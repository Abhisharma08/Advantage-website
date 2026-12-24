# Going live on a VPS

The live site runs on one server with Docker: **PostgreSQL 18** (content), the **site** (Next.js +
Payload) with uploads on a disk volume, and **Caddy** in front for HTTPS with automatic
certificates. Everything is defined in `deploy/`:

| File | What it is |
|---|---|
| `deploy/docker-compose.prod.yml` | The three services, the migration tool and the volumes |
| `deploy/Caddyfile` | HTTPS, `www` → bare domain, compression |
| `deploy/.env.production.example` | Every production setting; copy to `deploy/.env.production` on the server |
| `deploy/server-setup.sh` | One-time server preparation: Docker, firewall, security updates, swap |
| `deploy/restore.sh` | Loads a database dump and a media archive (first launch or recovery) |
| `deploy/backup.sh` | Nightly database + media backup, 14 days kept |

All commands below run from the repository folder on the server (`/opt/advantage`), and use:

```bash
dc() { docker compose -f deploy/docker-compose.prod.yml --env-file deploy/.env.production "$@"; }
```

## Server

Ubuntu 22.04/24.04 or Debian 12, at least 2 GB memory (the setup adds 4 GB swap below 8 GB, which the
build needs) and 20 GB disk. Ports 80 and 443 must be free.

```bash
sudo git clone https://github.com/Abhisharma08/Advantage-website.git /opt/advantage
cd /opt/advantage
sudo bash deploy/server-setup.sh
```

## Settings

```bash
cp deploy/.env.production.example deploy/.env.production
chmod 600 deploy/.env.production
openssl rand -hex 32   # run once per secret: PAYLOAD_SECRET, REVALIDATE_SECRET, POSTGRES_PASSWORD
nano deploy/.env.production
```

- `POSTGRES_PASSWORD` must also appear inside `BUILD_DATABASE_URL`.
- Use a **new** `PAYLOAD_SECRET`, not the preview's. Signed-in sessions don't carry over, so
  everyone signs in again once.
- Email (`SMTP_*`, `LEAD_EMAIL_ENABLED=true`) and Cloudflare Turnstile keys can be added later. The
  Turnstile *site* key is built into the pages, so after setting it rebuild (step 4 below), not
  only restart.

## Content and media (first launch)

The approved content is in the preview database (Neon); the uploaded files are in the project's
`media/` folder. Make both on the Mac that has the project, then copy them to the server:

```bash
# On the Mac, in the project folder. Neon runs PostgreSQL 18, so dump with an 18 client.
U=$(grep '^DATABASE_URL_UNPOOLED=' .env.neon | cut -d= -f2- | tr -d '"')
docker run --rm -e U="$U" postgres:18-alpine sh -c 'pg_dump "$U" --format=custom --no-owner --no-acl' > content.dump
tar czf media.tgz -C media .
scp content.dump media.tgz <user>@<server>:/opt/advantage/
```

On the server:

```bash
dc up -d postgres
bash deploy/restore.sh content.dump media.tgz
rm content.dump media.tgz
```

Do not use the local development database as the source: it is schema-pushed, not
migration-managed, and the migration tool refuses it.

## Build and start

```bash
dc build migrate && dc run --rm -T migrate </dev/null        # 1. apply any new migrations
set -a; . deploy/.env.production; set +a                     # 2. build secrets for the next step
docker tag advantage-web:latest advantage-web:previous 2>/dev/null || true   # 3. keep a rollback
dc build app                                                 # 4. build (reads the database)
dc up -d                                                     # 5. start / replace
dc ps                                                        # app should be "healthy"
```

## Test before switching the domain

Caddy can't get a certificate until the domain points at the server, so start everything except
Caddy (`dc up -d postgres app`) and test the site on the server's loopback port:

```bash
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3000/               # 200
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3000/no-such-page   # 404
dc logs app --tail 50
```

To look at it in a browser from your computer: `ssh -L 3001:127.0.0.1:3000 <user>@<server>`, then
open `http://localhost:3001`. Start Caddy (`dc up -d`) only when switching the domain, so it does
not keep failing certificate requests before the DNS points here.

## Switch the domain

At the DNS provider for `advanintegrated.in`. A day before, lower the TTL to 300 seconds if you
can.

| Type | Name | Value |
|---|---|---|
| A | `@` | server IP |
| A | `www` | server IP |

`advanintegrated.com` and `advanintegrated.co.in` currently stay on GoDaddy domain forwarding to
`advanintegrated.in` (it forwards the home page only), and `REDIRECT_DOMAINS` is empty. To serve
them from this server instead, list them in `REDIRECT_DOMAINS`, then do the same DNS change for each: an `A` record for `@` to the server IP, and `www` as an `A` record to the
server IP or a `CNAME` to `@`. Turn off any registrar "domain forwarding" on them: the server does
the redirect, keeping the path (GoDaddy's forwarding only redirected the home page). Leave
`MX` and other mail records alone.

Remove any old `AAAA` records that point elsewhere. Within minutes of the change Caddy obtains
the certificates by itself (`dc logs caddy` shows `certificate obtained`). Then check:

```bash
curl -sI https://advanintegrated.in/ | head -1                 # 200
curl -sI https://www.advanintegrated.in/ | grep -i location     # → https://advanintegrated.in/
curl -sI http://advanintegrated.in/ | grep -i location          # → https://
curl -sI https://advanintegrated.in/Metro-Advertising/ | grep -iE '^HTTP|location'   # 308 → /metro-advertising
curl -sI https://advanintegrated.com/our-work | grep -i location     # → https://advanintegrated.in/our-work
curl -sI https://www.advanintegrated.co.in/blog | grep -i location  # → https://advanintegrated.in/blog
```

## After launch

1. In the CMS: **SEO settings → Allow indexing** on (with `SITE_ALLOW_INDEXING=true` in the
   settings file). Then check `https://advanintegrated.in/robots.txt` no longer blocks everything.
2. Change the admin password, and add individual editor accounts.
3. Submit `https://advanintegrated.in/sitemap.xml` in Google Search Console.
4. Send a test enquiry once email is configured and confirm it arrives.
5. Backups:
   ```bash
   sudo crontab -e
   30 2 * * * /opt/advantage/deploy/backup.sh >> /var/log/advantage-backup.log 2>&1
   ```
   Copy `/var/backups/advantage` off the server regularly; a backup on the same server doesn't
   survive losing the server.
6. Once the live site is confirmed, the Amplify preview, its S3 bucket and the Neon project can be
   deleted (or kept as a staging copy).

## Updating the site

```bash
cd /opt/advantage && git pull
dc build migrate && dc run --rm -T migrate </dev/null
set -a; . deploy/.env.production; set +a
docker tag advantage-web:latest advantage-web:previous
dc build app && dc up -d
```

**Roll back** the site (not the database) to the previous build:

```bash
docker tag advantage-web:previous advantage-web:latest && dc up -d app
```

**Restore** a backup: `bash deploy/restore.sh /var/backups/advantage/db-<stamp>.dump /var/backups/advantage/media-<stamp>.tgz`, then `dc up -d`.

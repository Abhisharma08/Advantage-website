#!/usr/bin/env bash
# Nightly backup: database dump + media files, kept for 14 days in /var/backups/advantage.
# Install (as root):  crontab -e  →  30 2 * * * /opt/advantage/deploy/backup.sh >> /var/log/advantage-backup.log 2>&1
# Copy the backup folder off the server regularly (another machine or storage) — a backup that
# only lives on the same server does not survive losing the server.
set -euo pipefail
cd "$(dirname "$0")/.."
DEST=${BACKUP_DIR:-/var/backups/advantage}
KEEP_DAYS=${BACKUP_KEEP_DAYS:-14}
STAMP=$(date +%Y%m%d-%H%M%S)
DC="docker compose -f deploy/docker-compose.prod.yml --env-file deploy/.env.production"
mkdir -p "$DEST"; chmod 700 "$DEST"

$DC exec -T postgres sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --format=custom --no-owner --no-acl' > "$DEST/db-$STAMP.dump"
docker run --rm -v advantage-prod_media:/media:ro -v "$DEST":/out alpine tar czf "/out/media-$STAMP.tgz" -C /media .

find "$DEST" -name 'db-*.dump' -mtime +"$KEEP_DAYS" -delete
find "$DEST" -name 'media-*.tgz' -mtime +"$KEEP_DAYS" -delete
echo "$(date -Is) backup ok: db-$STAMP.dump media-$STAMP.tgz"

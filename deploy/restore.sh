#!/usr/bin/env bash
# Load a database dump and a media archive into the production stack (first launch, or recovery).
#   bash deploy/restore.sh <db.dump> <media.tgz>
# Replaces the current database contents. The site is stopped while restoring.
set -euo pipefail
cd "$(dirname "$0")/.."
DB_DUMP=$(realpath "$1"); MEDIA_TGZ=$(realpath "$2")
DC="docker compose -f deploy/docker-compose.prod.yml --env-file deploy/.env.production"

$DC stop app || true
$DC up -d postgres
# Wait on TCP: on a brand-new volume the image first runs a socket-only setup server, then restarts.
$DC exec -T postgres sh -c 'until pg_isready -q -h 127.0.0.1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"; do sleep 1; done; sleep 2; until pg_isready -q -h 127.0.0.1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"; do sleep 1; done'
$DC exec -T postgres sh -c 'pg_restore -h 127.0.0.1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" --clean --if-exists --no-owner --no-acl --single-transaction' < "$DB_DUMP"

docker volume create advantage-prod_media >/dev/null
docker run --rm -v advantage-prod_media:/media -v "$MEDIA_TGZ":/in.tgz:ro alpine \
  sh -c 'tar xzf /in.tgz -C /media && chown -R 1001:1001 /media'
echo "Restored. Apply any newer migrations, then start the site (see docs/DEPLOY-VPS.md)."

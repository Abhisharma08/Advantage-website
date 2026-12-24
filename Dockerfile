# syntax=docker/dockerfile:1.10
# Multi-stage production image for the AD Vantage website (Next.js + Payload).
# Build:  docker build -t advantage-web .
# The build renders the shared layout / 404 page, so it needs read access to the target
# database, passed as BuildKit secrets (never as build args):
#   DATABASE_URL=... PAYLOAD_SECRET=... docker build \
#     --secret id=database_url,env=DATABASE_URL --secret id=payload_secret,env=PAYLOAD_SECRET \
#     --build-arg NEXT_PUBLIC_SERVER_URL=https://advanintegrated.in -t advantage-web .

ARG NODE_VERSION=24.24.0

FROM node:${NODE_VERSION}-alpine AS base
RUN apk add --no-cache libc6-compat
ENV PNPM_HOME=/pnpm PATH=/pnpm:$PATH NEXT_TELEMETRY_DISABLED=1
RUN corepack enable && corepack prepare pnpm@10.34.10 --activate
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml .npmrc ./
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile

# Migrations only (dependencies + source, no build): applies schema changes before a build.
FROM base AS migrator
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NODE_ENV=production
CMD ["pnpm", "migration:run"]

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ARG NEXT_PUBLIC_SERVER_URL
# Public Turnstile site key: read in the browser, so it is fixed at build time.
ARG NEXT_PUBLIC_TURNSTILE_SITE_KEY=
ARG SKIP_BUILD_STATIC_GENERATION=false
ENV NEXT_PUBLIC_SERVER_URL=${NEXT_PUBLIC_SERVER_URL} NEXT_PUBLIC_TURNSTILE_SITE_KEY=${NEXT_PUBLIC_TURNSTILE_SITE_KEY} SKIP_BUILD_STATIC_GENERATION=${SKIP_BUILD_STATIC_GENERATION} NODE_ENV=production
RUN --mount=type=secret,id=database_url,env=DATABASE_URL \
    --mount=type=secret,id=payload_secret,env=PAYLOAD_SECRET \
    PAYLOAD_SECRET=${PAYLOAD_SECRET:-build-only-placeholder-secret-not-used-at-runtime-000} pnpm build

FROM node:${NODE_VERSION}-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs && apk add --no-cache wget
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
# Local media directory (only used when S3 is not configured); mount a volume here.
RUN mkdir -p /app/media && chown nextjs:nodejs /app/media
USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=5s --start-period=30s --retries=5 CMD wget -qO- http://127.0.0.1:3000/healthz || exit 1
CMD ["node", "server.js"]

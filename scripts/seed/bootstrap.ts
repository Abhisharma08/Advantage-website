/**
 * Bootstrap a fresh environment (CI, new staging) with the approved migrated content from the
 * committed extraction (data/source/extracted.json). Media binaries are imported only when
 * present locally (pnpm migrate:media:download). Equivalent to `pnpm migrate:content`.
 */
await import('../migrate/import')
export {}

import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

/**
 * Content only (requested 2026-12-24): the home page About section's link said "Read More",
 * which search engines flag as non-descriptive (Lighthouse link-text). It now says where it goes.
 * Only rows still carrying the old label change, so an editor's own wording is left alone.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  UPDATE "pages_blocks_text_image" SET "cta_label" = 'More about us'
    WHERE "cta_label" = 'Read More' AND "_parent_id" IN (SELECT "id" FROM "pages" WHERE "slug" = 'home');
  UPDATE "_pages_v_blocks_text_image" SET "cta_label" = 'More about us'
    WHERE "cta_label" = 'Read More' AND "_parent_id" IN (SELECT "id" FROM "_pages_v" WHERE "version_slug" = 'home');`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  UPDATE "pages_blocks_text_image" SET "cta_label" = 'Read More'
    WHERE "cta_label" = 'More about us' AND "_parent_id" IN (SELECT "id" FROM "pages" WHERE "slug" = 'home');
  UPDATE "_pages_v_blocks_text_image" SET "cta_label" = 'Read More'
    WHERE "cta_label" = 'More about us' AND "_parent_id" IN (SELECT "id" FROM "_pages_v" WHERE "version_slug" = 'home');`)
}

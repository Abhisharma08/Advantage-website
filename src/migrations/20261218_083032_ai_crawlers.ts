import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_seo_settings_ai_crawlers" AS ENUM('allow', 'blockTraining', 'blockAll');
  ALTER TABLE "seo_settings" ADD COLUMN "ai_crawlers" "enum_seo_settings_ai_crawlers" DEFAULT 'allow';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "seo_settings" DROP COLUMN "ai_crawlers";
  DROP TYPE "public"."enum_seo_settings_ai_crawlers";`)
}

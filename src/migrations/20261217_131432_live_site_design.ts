import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_pages_blocks_hero_variant" ADD VALUE 'banner' BEFORE 'minimal';
  ALTER TYPE "public"."enum_pages_blocks_service_cards_variant" ADD VALUE 'map';
  ALTER TYPE "public"."enum__pages_v_blocks_hero_variant" ADD VALUE 'banner' BEFORE 'minimal';
  ALTER TYPE "public"."enum__pages_v_blocks_service_cards_variant" ADD VALUE 'map';
  ALTER TYPE "public"."enum_services_blocks_hero_variant" ADD VALUE 'banner' BEFORE 'minimal';
  ALTER TYPE "public"."enum_services_blocks_service_cards_variant" ADD VALUE 'map';
  ALTER TYPE "public"."enum__services_v_blocks_hero_variant" ADD VALUE 'banner' BEFORE 'minimal';
  ALTER TYPE "public"."enum__services_v_blocks_service_cards_variant" ADD VALUE 'map';
  ALTER TYPE "public"."enum_posts_blocks_hero_variant" ADD VALUE 'banner' BEFORE 'minimal';
  ALTER TYPE "public"."enum_posts_blocks_service_cards_variant" ADD VALUE 'map';
  ALTER TYPE "public"."enum__posts_v_blocks_hero_variant" ADD VALUE 'banner' BEFORE 'minimal';
  ALTER TYPE "public"."enum__posts_v_blocks_service_cards_variant" ADD VALUE 'map';
  ALTER TYPE "public"."enum_case_studies_blocks_hero_variant" ADD VALUE 'banner' BEFORE 'minimal';
  ALTER TYPE "public"."enum_case_studies_blocks_service_cards_variant" ADD VALUE 'map';
  ALTER TYPE "public"."enum__case_studies_v_blocks_hero_variant" ADD VALUE 'banner' BEFORE 'minimal';
  ALTER TYPE "public"."enum__case_studies_v_blocks_service_cards_variant" ADD VALUE 'map';
  ALTER TABLE "services" ADD COLUMN "banner_image_id" integer;
  ALTER TABLE "_services_v" ADD COLUMN "version_banner_image_id" integer;
  ALTER TABLE "posts" ADD COLUMN "banner_image_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_banner_image_id" integer;
  ALTER TABLE "case_studies" ADD COLUMN "banner_image_id" integer;
  ALTER TABLE "_case_studies_v" ADD COLUMN "version_banner_image_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "default_banner_id" integer;
  ALTER TABLE "services" ADD CONSTRAINT "services_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_banner_image_id_media_id_fk" FOREIGN KEY ("version_banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_banner_image_id_media_id_fk" FOREIGN KEY ("version_banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_banner_image_id_media_id_fk" FOREIGN KEY ("version_banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_default_banner_id_media_id_fk" FOREIGN KEY ("default_banner_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "services_banner_image_idx" ON "services" USING btree ("banner_image_id");
  CREATE INDEX "_services_v_version_version_banner_image_idx" ON "_services_v" USING btree ("version_banner_image_id");
  CREATE INDEX "posts_banner_image_idx" ON "posts" USING btree ("banner_image_id");
  CREATE INDEX "_posts_v_version_version_banner_image_idx" ON "_posts_v" USING btree ("version_banner_image_id");
  CREATE INDEX "case_studies_banner_image_idx" ON "case_studies" USING btree ("banner_image_id");
  CREATE INDEX "_case_studies_v_version_version_banner_image_idx" ON "_case_studies_v" USING btree ("version_banner_image_id");
  CREATE INDEX "site_settings_default_banner_idx" ON "site_settings" USING btree ("default_banner_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services" DROP CONSTRAINT "services_banner_image_id_media_id_fk";
  
  ALTER TABLE "_services_v" DROP CONSTRAINT "_services_v_version_banner_image_id_media_id_fk";
  
  ALTER TABLE "posts" DROP CONSTRAINT "posts_banner_image_id_media_id_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT "_posts_v_version_banner_image_id_media_id_fk";
  
  ALTER TABLE "case_studies" DROP CONSTRAINT "case_studies_banner_image_id_media_id_fk";
  
  ALTER TABLE "_case_studies_v" DROP CONSTRAINT "_case_studies_v_version_banner_image_id_media_id_fk";
  
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_default_banner_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::text;
  DROP TYPE "public"."enum_pages_blocks_hero_variant";
  CREATE TYPE "public"."enum_pages_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'slider', 'minimal');
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::"public"."enum_pages_blocks_hero_variant";
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_pages_blocks_hero_variant" USING "variant"::"public"."enum_pages_blocks_hero_variant";
  ALTER TABLE "pages_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::text;
  DROP TYPE "public"."enum_pages_blocks_service_cards_variant";
  CREATE TYPE "public"."enum_pages_blocks_service_cards_variant" AS ENUM('cards', 'list');
  ALTER TABLE "pages_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::"public"."enum_pages_blocks_service_cards_variant";
  ALTER TABLE "pages_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_pages_blocks_service_cards_variant" USING "variant"::"public"."enum_pages_blocks_service_cards_variant";
  ALTER TABLE "_pages_v_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::text;
  DROP TYPE "public"."enum__pages_v_blocks_hero_variant";
  CREATE TYPE "public"."enum__pages_v_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'slider', 'minimal');
  ALTER TABLE "_pages_v_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::"public"."enum__pages_v_blocks_hero_variant";
  ALTER TABLE "_pages_v_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__pages_v_blocks_hero_variant" USING "variant"::"public"."enum__pages_v_blocks_hero_variant";
  ALTER TABLE "_pages_v_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::text;
  DROP TYPE "public"."enum__pages_v_blocks_service_cards_variant";
  CREATE TYPE "public"."enum__pages_v_blocks_service_cards_variant" AS ENUM('cards', 'list');
  ALTER TABLE "_pages_v_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::"public"."enum__pages_v_blocks_service_cards_variant";
  ALTER TABLE "_pages_v_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__pages_v_blocks_service_cards_variant" USING "variant"::"public"."enum__pages_v_blocks_service_cards_variant";
  ALTER TABLE "services_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "services_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::text;
  DROP TYPE "public"."enum_services_blocks_hero_variant";
  CREATE TYPE "public"."enum_services_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'slider', 'minimal');
  ALTER TABLE "services_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::"public"."enum_services_blocks_hero_variant";
  ALTER TABLE "services_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_services_blocks_hero_variant" USING "variant"::"public"."enum_services_blocks_hero_variant";
  ALTER TABLE "services_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "services_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::text;
  DROP TYPE "public"."enum_services_blocks_service_cards_variant";
  CREATE TYPE "public"."enum_services_blocks_service_cards_variant" AS ENUM('cards', 'list');
  ALTER TABLE "services_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::"public"."enum_services_blocks_service_cards_variant";
  ALTER TABLE "services_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_services_blocks_service_cards_variant" USING "variant"::"public"."enum_services_blocks_service_cards_variant";
  ALTER TABLE "_services_v_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_services_v_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::text;
  DROP TYPE "public"."enum__services_v_blocks_hero_variant";
  CREATE TYPE "public"."enum__services_v_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'slider', 'minimal');
  ALTER TABLE "_services_v_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::"public"."enum__services_v_blocks_hero_variant";
  ALTER TABLE "_services_v_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__services_v_blocks_hero_variant" USING "variant"::"public"."enum__services_v_blocks_hero_variant";
  ALTER TABLE "_services_v_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_services_v_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::text;
  DROP TYPE "public"."enum__services_v_blocks_service_cards_variant";
  CREATE TYPE "public"."enum__services_v_blocks_service_cards_variant" AS ENUM('cards', 'list');
  ALTER TABLE "_services_v_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::"public"."enum__services_v_blocks_service_cards_variant";
  ALTER TABLE "_services_v_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__services_v_blocks_service_cards_variant" USING "variant"::"public"."enum__services_v_blocks_service_cards_variant";
  ALTER TABLE "posts_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "posts_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::text;
  DROP TYPE "public"."enum_posts_blocks_hero_variant";
  CREATE TYPE "public"."enum_posts_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'slider', 'minimal');
  ALTER TABLE "posts_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::"public"."enum_posts_blocks_hero_variant";
  ALTER TABLE "posts_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_posts_blocks_hero_variant" USING "variant"::"public"."enum_posts_blocks_hero_variant";
  ALTER TABLE "posts_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "posts_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::text;
  DROP TYPE "public"."enum_posts_blocks_service_cards_variant";
  CREATE TYPE "public"."enum_posts_blocks_service_cards_variant" AS ENUM('cards', 'list');
  ALTER TABLE "posts_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::"public"."enum_posts_blocks_service_cards_variant";
  ALTER TABLE "posts_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_posts_blocks_service_cards_variant" USING "variant"::"public"."enum_posts_blocks_service_cards_variant";
  ALTER TABLE "_posts_v_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_posts_v_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::text;
  DROP TYPE "public"."enum__posts_v_blocks_hero_variant";
  CREATE TYPE "public"."enum__posts_v_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'slider', 'minimal');
  ALTER TABLE "_posts_v_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::"public"."enum__posts_v_blocks_hero_variant";
  ALTER TABLE "_posts_v_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__posts_v_blocks_hero_variant" USING "variant"::"public"."enum__posts_v_blocks_hero_variant";
  ALTER TABLE "_posts_v_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_posts_v_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::text;
  DROP TYPE "public"."enum__posts_v_blocks_service_cards_variant";
  CREATE TYPE "public"."enum__posts_v_blocks_service_cards_variant" AS ENUM('cards', 'list');
  ALTER TABLE "_posts_v_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::"public"."enum__posts_v_blocks_service_cards_variant";
  ALTER TABLE "_posts_v_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__posts_v_blocks_service_cards_variant" USING "variant"::"public"."enum__posts_v_blocks_service_cards_variant";
  ALTER TABLE "case_studies_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "case_studies_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::text;
  DROP TYPE "public"."enum_case_studies_blocks_hero_variant";
  CREATE TYPE "public"."enum_case_studies_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'slider', 'minimal');
  ALTER TABLE "case_studies_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::"public"."enum_case_studies_blocks_hero_variant";
  ALTER TABLE "case_studies_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_case_studies_blocks_hero_variant" USING "variant"::"public"."enum_case_studies_blocks_hero_variant";
  ALTER TABLE "case_studies_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "case_studies_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::text;
  DROP TYPE "public"."enum_case_studies_blocks_service_cards_variant";
  CREATE TYPE "public"."enum_case_studies_blocks_service_cards_variant" AS ENUM('cards', 'list');
  ALTER TABLE "case_studies_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::"public"."enum_case_studies_blocks_service_cards_variant";
  ALTER TABLE "case_studies_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_case_studies_blocks_service_cards_variant" USING "variant"::"public"."enum_case_studies_blocks_service_cards_variant";
  ALTER TABLE "_case_studies_v_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_case_studies_v_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::text;
  DROP TYPE "public"."enum__case_studies_v_blocks_hero_variant";
  CREATE TYPE "public"."enum__case_studies_v_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'slider', 'minimal');
  ALTER TABLE "_case_studies_v_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::"public"."enum__case_studies_v_blocks_hero_variant";
  ALTER TABLE "_case_studies_v_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__case_studies_v_blocks_hero_variant" USING "variant"::"public"."enum__case_studies_v_blocks_hero_variant";
  ALTER TABLE "_case_studies_v_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_case_studies_v_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::text;
  DROP TYPE "public"."enum__case_studies_v_blocks_service_cards_variant";
  CREATE TYPE "public"."enum__case_studies_v_blocks_service_cards_variant" AS ENUM('cards', 'list');
  ALTER TABLE "_case_studies_v_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::"public"."enum__case_studies_v_blocks_service_cards_variant";
  ALTER TABLE "_case_studies_v_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__case_studies_v_blocks_service_cards_variant" USING "variant"::"public"."enum__case_studies_v_blocks_service_cards_variant";
  DROP INDEX "services_banner_image_idx";
  DROP INDEX "_services_v_version_version_banner_image_idx";
  DROP INDEX "posts_banner_image_idx";
  DROP INDEX "_posts_v_version_version_banner_image_idx";
  DROP INDEX "case_studies_banner_image_idx";
  DROP INDEX "_case_studies_v_version_version_banner_image_idx";
  DROP INDEX "site_settings_default_banner_idx";
  ALTER TABLE "services" DROP COLUMN "banner_image_id";
  ALTER TABLE "_services_v" DROP COLUMN "version_banner_image_id";
  ALTER TABLE "posts" DROP COLUMN "banner_image_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_banner_image_id";
  ALTER TABLE "case_studies" DROP COLUMN "banner_image_id";
  ALTER TABLE "_case_studies_v" DROP COLUMN "version_banner_image_id";
  ALTER TABLE "site_settings" DROP COLUMN "default_banner_id";`)
}

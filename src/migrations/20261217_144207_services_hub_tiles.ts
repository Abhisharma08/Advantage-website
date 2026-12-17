import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_pages_blocks_service_cards_variant" ADD VALUE 'tiles' BEFORE 'cards';
  ALTER TYPE "public"."enum_pages_blocks_service_cards_variant" ADD VALUE 'index';
  ALTER TYPE "public"."enum__pages_v_blocks_service_cards_variant" ADD VALUE 'tiles' BEFORE 'cards';
  ALTER TYPE "public"."enum__pages_v_blocks_service_cards_variant" ADD VALUE 'index';
  ALTER TYPE "public"."enum_services_blocks_service_cards_variant" ADD VALUE 'tiles' BEFORE 'cards';
  ALTER TYPE "public"."enum_services_blocks_service_cards_variant" ADD VALUE 'index';
  ALTER TYPE "public"."enum__services_v_blocks_service_cards_variant" ADD VALUE 'tiles' BEFORE 'cards';
  ALTER TYPE "public"."enum__services_v_blocks_service_cards_variant" ADD VALUE 'index';
  ALTER TYPE "public"."enum_posts_blocks_service_cards_variant" ADD VALUE 'tiles' BEFORE 'cards';
  ALTER TYPE "public"."enum_posts_blocks_service_cards_variant" ADD VALUE 'index';
  ALTER TYPE "public"."enum__posts_v_blocks_service_cards_variant" ADD VALUE 'tiles' BEFORE 'cards';
  ALTER TYPE "public"."enum__posts_v_blocks_service_cards_variant" ADD VALUE 'index';
  ALTER TYPE "public"."enum_case_studies_blocks_service_cards_variant" ADD VALUE 'tiles' BEFORE 'cards';
  ALTER TYPE "public"."enum_case_studies_blocks_service_cards_variant" ADD VALUE 'index';
  ALTER TYPE "public"."enum__case_studies_v_blocks_service_cards_variant" ADD VALUE 'tiles' BEFORE 'cards';
  ALTER TYPE "public"."enum__case_studies_v_blocks_service_cards_variant" ADD VALUE 'index';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::text;
  DROP TYPE "public"."enum_pages_blocks_service_cards_variant";
  CREATE TYPE "public"."enum_pages_blocks_service_cards_variant" AS ENUM('cards', 'list', 'map');
  ALTER TABLE "pages_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::"public"."enum_pages_blocks_service_cards_variant";
  ALTER TABLE "pages_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_pages_blocks_service_cards_variant" USING "variant"::"public"."enum_pages_blocks_service_cards_variant";
  ALTER TABLE "_pages_v_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::text;
  DROP TYPE "public"."enum__pages_v_blocks_service_cards_variant";
  CREATE TYPE "public"."enum__pages_v_blocks_service_cards_variant" AS ENUM('cards', 'list', 'map');
  ALTER TABLE "_pages_v_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::"public"."enum__pages_v_blocks_service_cards_variant";
  ALTER TABLE "_pages_v_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__pages_v_blocks_service_cards_variant" USING "variant"::"public"."enum__pages_v_blocks_service_cards_variant";
  ALTER TABLE "services_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "services_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::text;
  DROP TYPE "public"."enum_services_blocks_service_cards_variant";
  CREATE TYPE "public"."enum_services_blocks_service_cards_variant" AS ENUM('cards', 'list', 'map');
  ALTER TABLE "services_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::"public"."enum_services_blocks_service_cards_variant";
  ALTER TABLE "services_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_services_blocks_service_cards_variant" USING "variant"::"public"."enum_services_blocks_service_cards_variant";
  ALTER TABLE "_services_v_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_services_v_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::text;
  DROP TYPE "public"."enum__services_v_blocks_service_cards_variant";
  CREATE TYPE "public"."enum__services_v_blocks_service_cards_variant" AS ENUM('cards', 'list', 'map');
  ALTER TABLE "_services_v_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::"public"."enum__services_v_blocks_service_cards_variant";
  ALTER TABLE "_services_v_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__services_v_blocks_service_cards_variant" USING "variant"::"public"."enum__services_v_blocks_service_cards_variant";
  ALTER TABLE "posts_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "posts_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::text;
  DROP TYPE "public"."enum_posts_blocks_service_cards_variant";
  CREATE TYPE "public"."enum_posts_blocks_service_cards_variant" AS ENUM('cards', 'list', 'map');
  ALTER TABLE "posts_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::"public"."enum_posts_blocks_service_cards_variant";
  ALTER TABLE "posts_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_posts_blocks_service_cards_variant" USING "variant"::"public"."enum_posts_blocks_service_cards_variant";
  ALTER TABLE "_posts_v_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_posts_v_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::text;
  DROP TYPE "public"."enum__posts_v_blocks_service_cards_variant";
  CREATE TYPE "public"."enum__posts_v_blocks_service_cards_variant" AS ENUM('cards', 'list', 'map');
  ALTER TABLE "_posts_v_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::"public"."enum__posts_v_blocks_service_cards_variant";
  ALTER TABLE "_posts_v_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__posts_v_blocks_service_cards_variant" USING "variant"::"public"."enum__posts_v_blocks_service_cards_variant";
  ALTER TABLE "case_studies_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "case_studies_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::text;
  DROP TYPE "public"."enum_case_studies_blocks_service_cards_variant";
  CREATE TYPE "public"."enum_case_studies_blocks_service_cards_variant" AS ENUM('cards', 'list', 'map');
  ALTER TABLE "case_studies_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::"public"."enum_case_studies_blocks_service_cards_variant";
  ALTER TABLE "case_studies_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_case_studies_blocks_service_cards_variant" USING "variant"::"public"."enum_case_studies_blocks_service_cards_variant";
  ALTER TABLE "_case_studies_v_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_case_studies_v_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::text;
  DROP TYPE "public"."enum__case_studies_v_blocks_service_cards_variant";
  CREATE TYPE "public"."enum__case_studies_v_blocks_service_cards_variant" AS ENUM('cards', 'list', 'map');
  ALTER TABLE "_case_studies_v_blocks_service_cards" ALTER COLUMN "variant" SET DEFAULT 'cards'::"public"."enum__case_studies_v_blocks_service_cards_variant";
  ALTER TABLE "_case_studies_v_blocks_service_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__case_studies_v_blocks_service_cards_variant" USING "variant"::"public"."enum__case_studies_v_blocks_service_cards_variant";`)
}

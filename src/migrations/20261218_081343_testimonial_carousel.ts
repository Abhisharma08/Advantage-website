import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_pages_blocks_testimonials_variant" ADD VALUE 'carousel' BEFORE 'grid';
  ALTER TYPE "public"."enum__pages_v_blocks_testimonials_variant" ADD VALUE 'carousel' BEFORE 'grid';
  ALTER TYPE "public"."enum_services_blocks_testimonials_variant" ADD VALUE 'carousel' BEFORE 'grid';
  ALTER TYPE "public"."enum__services_v_blocks_testimonials_variant" ADD VALUE 'carousel' BEFORE 'grid';
  ALTER TYPE "public"."enum_posts_blocks_testimonials_variant" ADD VALUE 'carousel' BEFORE 'grid';
  ALTER TYPE "public"."enum__posts_v_blocks_testimonials_variant" ADD VALUE 'carousel' BEFORE 'grid';
  ALTER TYPE "public"."enum_case_studies_blocks_testimonials_variant" ADD VALUE 'carousel' BEFORE 'grid';
  ALTER TYPE "public"."enum__case_studies_v_blocks_testimonials_variant" ADD VALUE 'carousel' BEFORE 'grid';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_testimonials" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_testimonials" ALTER COLUMN "variant" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum_pages_blocks_testimonials_variant";
  CREATE TYPE "public"."enum_pages_blocks_testimonials_variant" AS ENUM('grid', 'list');
  ALTER TABLE "pages_blocks_testimonials" ALTER COLUMN "variant" SET DEFAULT 'grid'::"public"."enum_pages_blocks_testimonials_variant";
  ALTER TABLE "pages_blocks_testimonials" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_pages_blocks_testimonials_variant" USING "variant"::"public"."enum_pages_blocks_testimonials_variant";
  ALTER TABLE "_pages_v_blocks_testimonials" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_testimonials" ALTER COLUMN "variant" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum__pages_v_blocks_testimonials_variant";
  CREATE TYPE "public"."enum__pages_v_blocks_testimonials_variant" AS ENUM('grid', 'list');
  ALTER TABLE "_pages_v_blocks_testimonials" ALTER COLUMN "variant" SET DEFAULT 'grid'::"public"."enum__pages_v_blocks_testimonials_variant";
  ALTER TABLE "_pages_v_blocks_testimonials" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__pages_v_blocks_testimonials_variant" USING "variant"::"public"."enum__pages_v_blocks_testimonials_variant";
  ALTER TABLE "services_blocks_testimonials" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "services_blocks_testimonials" ALTER COLUMN "variant" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum_services_blocks_testimonials_variant";
  CREATE TYPE "public"."enum_services_blocks_testimonials_variant" AS ENUM('grid', 'list');
  ALTER TABLE "services_blocks_testimonials" ALTER COLUMN "variant" SET DEFAULT 'grid'::"public"."enum_services_blocks_testimonials_variant";
  ALTER TABLE "services_blocks_testimonials" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_services_blocks_testimonials_variant" USING "variant"::"public"."enum_services_blocks_testimonials_variant";
  ALTER TABLE "_services_v_blocks_testimonials" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_services_v_blocks_testimonials" ALTER COLUMN "variant" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum__services_v_blocks_testimonials_variant";
  CREATE TYPE "public"."enum__services_v_blocks_testimonials_variant" AS ENUM('grid', 'list');
  ALTER TABLE "_services_v_blocks_testimonials" ALTER COLUMN "variant" SET DEFAULT 'grid'::"public"."enum__services_v_blocks_testimonials_variant";
  ALTER TABLE "_services_v_blocks_testimonials" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__services_v_blocks_testimonials_variant" USING "variant"::"public"."enum__services_v_blocks_testimonials_variant";
  ALTER TABLE "posts_blocks_testimonials" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "posts_blocks_testimonials" ALTER COLUMN "variant" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum_posts_blocks_testimonials_variant";
  CREATE TYPE "public"."enum_posts_blocks_testimonials_variant" AS ENUM('grid', 'list');
  ALTER TABLE "posts_blocks_testimonials" ALTER COLUMN "variant" SET DEFAULT 'grid'::"public"."enum_posts_blocks_testimonials_variant";
  ALTER TABLE "posts_blocks_testimonials" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_posts_blocks_testimonials_variant" USING "variant"::"public"."enum_posts_blocks_testimonials_variant";
  ALTER TABLE "_posts_v_blocks_testimonials" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_posts_v_blocks_testimonials" ALTER COLUMN "variant" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum__posts_v_blocks_testimonials_variant";
  CREATE TYPE "public"."enum__posts_v_blocks_testimonials_variant" AS ENUM('grid', 'list');
  ALTER TABLE "_posts_v_blocks_testimonials" ALTER COLUMN "variant" SET DEFAULT 'grid'::"public"."enum__posts_v_blocks_testimonials_variant";
  ALTER TABLE "_posts_v_blocks_testimonials" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__posts_v_blocks_testimonials_variant" USING "variant"::"public"."enum__posts_v_blocks_testimonials_variant";
  ALTER TABLE "case_studies_blocks_testimonials" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "case_studies_blocks_testimonials" ALTER COLUMN "variant" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum_case_studies_blocks_testimonials_variant";
  CREATE TYPE "public"."enum_case_studies_blocks_testimonials_variant" AS ENUM('grid', 'list');
  ALTER TABLE "case_studies_blocks_testimonials" ALTER COLUMN "variant" SET DEFAULT 'grid'::"public"."enum_case_studies_blocks_testimonials_variant";
  ALTER TABLE "case_studies_blocks_testimonials" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_case_studies_blocks_testimonials_variant" USING "variant"::"public"."enum_case_studies_blocks_testimonials_variant";
  ALTER TABLE "_case_studies_v_blocks_testimonials" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_case_studies_v_blocks_testimonials" ALTER COLUMN "variant" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum__case_studies_v_blocks_testimonials_variant";
  CREATE TYPE "public"."enum__case_studies_v_blocks_testimonials_variant" AS ENUM('grid', 'list');
  ALTER TABLE "_case_studies_v_blocks_testimonials" ALTER COLUMN "variant" SET DEFAULT 'grid'::"public"."enum__case_studies_v_blocks_testimonials_variant";
  ALTER TABLE "_case_studies_v_blocks_testimonials" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__case_studies_v_blocks_testimonials_variant" USING "variant"::"public"."enum__case_studies_v_blocks_testimonials_variant";`)
}

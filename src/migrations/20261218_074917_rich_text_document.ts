import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_pages_blocks_rich_text_width" ADD VALUE 'document';
  ALTER TYPE "public"."enum__pages_v_blocks_rich_text_width" ADD VALUE 'document';
  ALTER TYPE "public"."enum_services_blocks_rich_text_width" ADD VALUE 'document';
  ALTER TYPE "public"."enum__services_v_blocks_rich_text_width" ADD VALUE 'document';
  ALTER TYPE "public"."enum_posts_blocks_rich_text_width" ADD VALUE 'document';
  ALTER TYPE "public"."enum__posts_v_blocks_rich_text_width" ADD VALUE 'document';
  ALTER TYPE "public"."enum_case_studies_blocks_rich_text_width" ADD VALUE 'document';
  ALTER TYPE "public"."enum__case_studies_v_blocks_rich_text_width" ADD VALUE 'document';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_rich_text" ALTER COLUMN "width" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_rich_text" ALTER COLUMN "width" SET DEFAULT 'prose'::text;
  DROP TYPE "public"."enum_pages_blocks_rich_text_width";
  CREATE TYPE "public"."enum_pages_blocks_rich_text_width" AS ENUM('prose', 'wide');
  ALTER TABLE "pages_blocks_rich_text" ALTER COLUMN "width" SET DEFAULT 'prose'::"public"."enum_pages_blocks_rich_text_width";
  ALTER TABLE "pages_blocks_rich_text" ALTER COLUMN "width" SET DATA TYPE "public"."enum_pages_blocks_rich_text_width" USING "width"::"public"."enum_pages_blocks_rich_text_width";
  ALTER TABLE "_pages_v_blocks_rich_text" ALTER COLUMN "width" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_rich_text" ALTER COLUMN "width" SET DEFAULT 'prose'::text;
  DROP TYPE "public"."enum__pages_v_blocks_rich_text_width";
  CREATE TYPE "public"."enum__pages_v_blocks_rich_text_width" AS ENUM('prose', 'wide');
  ALTER TABLE "_pages_v_blocks_rich_text" ALTER COLUMN "width" SET DEFAULT 'prose'::"public"."enum__pages_v_blocks_rich_text_width";
  ALTER TABLE "_pages_v_blocks_rich_text" ALTER COLUMN "width" SET DATA TYPE "public"."enum__pages_v_blocks_rich_text_width" USING "width"::"public"."enum__pages_v_blocks_rich_text_width";
  ALTER TABLE "services_blocks_rich_text" ALTER COLUMN "width" SET DATA TYPE text;
  ALTER TABLE "services_blocks_rich_text" ALTER COLUMN "width" SET DEFAULT 'prose'::text;
  DROP TYPE "public"."enum_services_blocks_rich_text_width";
  CREATE TYPE "public"."enum_services_blocks_rich_text_width" AS ENUM('prose', 'wide');
  ALTER TABLE "services_blocks_rich_text" ALTER COLUMN "width" SET DEFAULT 'prose'::"public"."enum_services_blocks_rich_text_width";
  ALTER TABLE "services_blocks_rich_text" ALTER COLUMN "width" SET DATA TYPE "public"."enum_services_blocks_rich_text_width" USING "width"::"public"."enum_services_blocks_rich_text_width";
  ALTER TABLE "_services_v_blocks_rich_text" ALTER COLUMN "width" SET DATA TYPE text;
  ALTER TABLE "_services_v_blocks_rich_text" ALTER COLUMN "width" SET DEFAULT 'prose'::text;
  DROP TYPE "public"."enum__services_v_blocks_rich_text_width";
  CREATE TYPE "public"."enum__services_v_blocks_rich_text_width" AS ENUM('prose', 'wide');
  ALTER TABLE "_services_v_blocks_rich_text" ALTER COLUMN "width" SET DEFAULT 'prose'::"public"."enum__services_v_blocks_rich_text_width";
  ALTER TABLE "_services_v_blocks_rich_text" ALTER COLUMN "width" SET DATA TYPE "public"."enum__services_v_blocks_rich_text_width" USING "width"::"public"."enum__services_v_blocks_rich_text_width";
  ALTER TABLE "posts_blocks_rich_text" ALTER COLUMN "width" SET DATA TYPE text;
  ALTER TABLE "posts_blocks_rich_text" ALTER COLUMN "width" SET DEFAULT 'prose'::text;
  DROP TYPE "public"."enum_posts_blocks_rich_text_width";
  CREATE TYPE "public"."enum_posts_blocks_rich_text_width" AS ENUM('prose', 'wide');
  ALTER TABLE "posts_blocks_rich_text" ALTER COLUMN "width" SET DEFAULT 'prose'::"public"."enum_posts_blocks_rich_text_width";
  ALTER TABLE "posts_blocks_rich_text" ALTER COLUMN "width" SET DATA TYPE "public"."enum_posts_blocks_rich_text_width" USING "width"::"public"."enum_posts_blocks_rich_text_width";
  ALTER TABLE "_posts_v_blocks_rich_text" ALTER COLUMN "width" SET DATA TYPE text;
  ALTER TABLE "_posts_v_blocks_rich_text" ALTER COLUMN "width" SET DEFAULT 'prose'::text;
  DROP TYPE "public"."enum__posts_v_blocks_rich_text_width";
  CREATE TYPE "public"."enum__posts_v_blocks_rich_text_width" AS ENUM('prose', 'wide');
  ALTER TABLE "_posts_v_blocks_rich_text" ALTER COLUMN "width" SET DEFAULT 'prose'::"public"."enum__posts_v_blocks_rich_text_width";
  ALTER TABLE "_posts_v_blocks_rich_text" ALTER COLUMN "width" SET DATA TYPE "public"."enum__posts_v_blocks_rich_text_width" USING "width"::"public"."enum__posts_v_blocks_rich_text_width";
  ALTER TABLE "case_studies_blocks_rich_text" ALTER COLUMN "width" SET DATA TYPE text;
  ALTER TABLE "case_studies_blocks_rich_text" ALTER COLUMN "width" SET DEFAULT 'prose'::text;
  DROP TYPE "public"."enum_case_studies_blocks_rich_text_width";
  CREATE TYPE "public"."enum_case_studies_blocks_rich_text_width" AS ENUM('prose', 'wide');
  ALTER TABLE "case_studies_blocks_rich_text" ALTER COLUMN "width" SET DEFAULT 'prose'::"public"."enum_case_studies_blocks_rich_text_width";
  ALTER TABLE "case_studies_blocks_rich_text" ALTER COLUMN "width" SET DATA TYPE "public"."enum_case_studies_blocks_rich_text_width" USING "width"::"public"."enum_case_studies_blocks_rich_text_width";
  ALTER TABLE "_case_studies_v_blocks_rich_text" ALTER COLUMN "width" SET DATA TYPE text;
  ALTER TABLE "_case_studies_v_blocks_rich_text" ALTER COLUMN "width" SET DEFAULT 'prose'::text;
  DROP TYPE "public"."enum__case_studies_v_blocks_rich_text_width";
  CREATE TYPE "public"."enum__case_studies_v_blocks_rich_text_width" AS ENUM('prose', 'wide');
  ALTER TABLE "_case_studies_v_blocks_rich_text" ALTER COLUMN "width" SET DEFAULT 'prose'::"public"."enum__case_studies_v_blocks_rich_text_width";
  ALTER TABLE "_case_studies_v_blocks_rich_text" ALTER COLUMN "width" SET DATA TYPE "public"."enum__case_studies_v_blocks_rich_text_width" USING "width"::"public"."enum__case_studies_v_blocks_rich_text_width";`)
}

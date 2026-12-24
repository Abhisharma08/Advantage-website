import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_logo_cloud_display" AS ENUM('wall', 'marquee');
  CREATE TYPE "public"."enum__pages_v_blocks_logo_cloud_display" AS ENUM('wall', 'marquee');
  CREATE TYPE "public"."enum_services_blocks_logo_cloud_display" AS ENUM('wall', 'marquee');
  CREATE TYPE "public"."enum__services_v_blocks_logo_cloud_display" AS ENUM('wall', 'marquee');
  CREATE TYPE "public"."enum_posts_blocks_logo_cloud_display" AS ENUM('wall', 'marquee');
  CREATE TYPE "public"."enum__posts_v_blocks_logo_cloud_display" AS ENUM('wall', 'marquee');
  CREATE TYPE "public"."enum_case_studies_blocks_logo_cloud_display" AS ENUM('wall', 'marquee');
  CREATE TYPE "public"."enum__case_studies_v_blocks_logo_cloud_display" AS ENUM('wall', 'marquee');
  ALTER TABLE "pages_blocks_logo_cloud" ADD COLUMN "display" "enum_pages_blocks_logo_cloud_display" DEFAULT 'wall';
  ALTER TABLE "_pages_v_blocks_logo_cloud" ADD COLUMN "display" "enum__pages_v_blocks_logo_cloud_display" DEFAULT 'wall';
  ALTER TABLE "services_blocks_logo_cloud" ADD COLUMN "display" "enum_services_blocks_logo_cloud_display" DEFAULT 'wall';
  ALTER TABLE "_services_v_blocks_logo_cloud" ADD COLUMN "display" "enum__services_v_blocks_logo_cloud_display" DEFAULT 'wall';
  ALTER TABLE "posts_blocks_logo_cloud" ADD COLUMN "display" "enum_posts_blocks_logo_cloud_display" DEFAULT 'wall';
  ALTER TABLE "_posts_v_blocks_logo_cloud" ADD COLUMN "display" "enum__posts_v_blocks_logo_cloud_display" DEFAULT 'wall';
  ALTER TABLE "case_studies_blocks_logo_cloud" ADD COLUMN "display" "enum_case_studies_blocks_logo_cloud_display" DEFAULT 'wall';
  ALTER TABLE "_case_studies_v_blocks_logo_cloud" ADD COLUMN "display" "enum__case_studies_v_blocks_logo_cloud_display" DEFAULT 'wall';`)
  // Requested 2026-12-24: the "Proudly Bonded With" logo rows (home, about) scroll; the Clients
  // page ("Brands We Serve") stays a wall.
  await db.execute(sql`
  UPDATE "pages_blocks_logo_cloud" SET "display" = 'marquee' WHERE "heading" = 'Proudly Bonded With';
  UPDATE "_pages_v_blocks_logo_cloud" SET "display" = 'marquee' WHERE "heading" = 'Proudly Bonded With';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_logo_cloud" DROP COLUMN "display";
  ALTER TABLE "_pages_v_blocks_logo_cloud" DROP COLUMN "display";
  ALTER TABLE "services_blocks_logo_cloud" DROP COLUMN "display";
  ALTER TABLE "_services_v_blocks_logo_cloud" DROP COLUMN "display";
  ALTER TABLE "posts_blocks_logo_cloud" DROP COLUMN "display";
  ALTER TABLE "_posts_v_blocks_logo_cloud" DROP COLUMN "display";
  ALTER TABLE "case_studies_blocks_logo_cloud" DROP COLUMN "display";
  ALTER TABLE "_case_studies_v_blocks_logo_cloud" DROP COLUMN "display";
  DROP TYPE "public"."enum_pages_blocks_logo_cloud_display";
  DROP TYPE "public"."enum__pages_v_blocks_logo_cloud_display";
  DROP TYPE "public"."enum_services_blocks_logo_cloud_display";
  DROP TYPE "public"."enum__services_v_blocks_logo_cloud_display";
  DROP TYPE "public"."enum_posts_blocks_logo_cloud_display";
  DROP TYPE "public"."enum__posts_v_blocks_logo_cloud_display";
  DROP TYPE "public"."enum_case_studies_blocks_logo_cloud_display";
  DROP TYPE "public"."enum__case_studies_v_blocks_logo_cloud_display";`)
}

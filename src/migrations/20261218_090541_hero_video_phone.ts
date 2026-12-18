import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_hero" ADD COLUMN "video_phone_id" integer;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "video_phone_id" integer;
  ALTER TABLE "services_blocks_hero" ADD COLUMN "video_phone_id" integer;
  ALTER TABLE "_services_v_blocks_hero" ADD COLUMN "video_phone_id" integer;
  ALTER TABLE "posts_blocks_hero" ADD COLUMN "video_phone_id" integer;
  ALTER TABLE "_posts_v_blocks_hero" ADD COLUMN "video_phone_id" integer;
  ALTER TABLE "case_studies_blocks_hero" ADD COLUMN "video_phone_id" integer;
  ALTER TABLE "_case_studies_v_blocks_hero" ADD COLUMN "video_phone_id" integer;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_video_phone_id_media_id_fk" FOREIGN KEY ("video_phone_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_video_phone_id_media_id_fk" FOREIGN KEY ("video_phone_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_hero" ADD CONSTRAINT "services_blocks_hero_video_phone_id_media_id_fk" FOREIGN KEY ("video_phone_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero" ADD CONSTRAINT "_services_v_blocks_hero_video_phone_id_media_id_fk" FOREIGN KEY ("video_phone_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_hero" ADD CONSTRAINT "posts_blocks_hero_video_phone_id_media_id_fk" FOREIGN KEY ("video_phone_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_hero" ADD CONSTRAINT "_posts_v_blocks_hero_video_phone_id_media_id_fk" FOREIGN KEY ("video_phone_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_hero" ADD CONSTRAINT "case_studies_blocks_hero_video_phone_id_media_id_fk" FOREIGN KEY ("video_phone_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_hero" ADD CONSTRAINT "_case_studies_v_blocks_hero_video_phone_id_media_id_fk" FOREIGN KEY ("video_phone_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_video_phone_idx" ON "pages_blocks_hero" USING btree ("video_phone_id");
  CREATE INDEX "_pages_v_blocks_hero_video_phone_idx" ON "_pages_v_blocks_hero" USING btree ("video_phone_id");
  CREATE INDEX "services_blocks_hero_video_phone_idx" ON "services_blocks_hero" USING btree ("video_phone_id");
  CREATE INDEX "_services_v_blocks_hero_video_phone_idx" ON "_services_v_blocks_hero" USING btree ("video_phone_id");
  CREATE INDEX "posts_blocks_hero_video_phone_idx" ON "posts_blocks_hero" USING btree ("video_phone_id");
  CREATE INDEX "_posts_v_blocks_hero_video_phone_idx" ON "_posts_v_blocks_hero" USING btree ("video_phone_id");
  CREATE INDEX "case_studies_blocks_hero_video_phone_idx" ON "case_studies_blocks_hero" USING btree ("video_phone_id");
  CREATE INDEX "_case_studies_v_blocks_hero_video_phone_idx" ON "_case_studies_v_blocks_hero" USING btree ("video_phone_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_hero" DROP CONSTRAINT "pages_blocks_hero_video_phone_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_hero" DROP CONSTRAINT "_pages_v_blocks_hero_video_phone_id_media_id_fk";
  
  ALTER TABLE "services_blocks_hero" DROP CONSTRAINT "services_blocks_hero_video_phone_id_media_id_fk";
  
  ALTER TABLE "_services_v_blocks_hero" DROP CONSTRAINT "_services_v_blocks_hero_video_phone_id_media_id_fk";
  
  ALTER TABLE "posts_blocks_hero" DROP CONSTRAINT "posts_blocks_hero_video_phone_id_media_id_fk";
  
  ALTER TABLE "_posts_v_blocks_hero" DROP CONSTRAINT "_posts_v_blocks_hero_video_phone_id_media_id_fk";
  
  ALTER TABLE "case_studies_blocks_hero" DROP CONSTRAINT "case_studies_blocks_hero_video_phone_id_media_id_fk";
  
  ALTER TABLE "_case_studies_v_blocks_hero" DROP CONSTRAINT "_case_studies_v_blocks_hero_video_phone_id_media_id_fk";
  
  DROP INDEX "pages_blocks_hero_video_phone_idx";
  DROP INDEX "_pages_v_blocks_hero_video_phone_idx";
  DROP INDEX "services_blocks_hero_video_phone_idx";
  DROP INDEX "_services_v_blocks_hero_video_phone_idx";
  DROP INDEX "posts_blocks_hero_video_phone_idx";
  DROP INDEX "_posts_v_blocks_hero_video_phone_idx";
  DROP INDEX "case_studies_blocks_hero_video_phone_idx";
  DROP INDEX "_case_studies_v_blocks_hero_video_phone_idx";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "video_phone_id";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "video_phone_id";
  ALTER TABLE "services_blocks_hero" DROP COLUMN "video_phone_id";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN "video_phone_id";
  ALTER TABLE "posts_blocks_hero" DROP COLUMN "video_phone_id";
  ALTER TABLE "_posts_v_blocks_hero" DROP COLUMN "video_phone_id";
  ALTER TABLE "case_studies_blocks_hero" DROP COLUMN "video_phone_id";
  ALTER TABLE "_case_studies_v_blocks_hero" DROP COLUMN "video_phone_id";`)
}

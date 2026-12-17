import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_hero_slides_primary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_hero_slides_secondary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_slides_primary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_slides_secondary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_services_blocks_hero_slides_primary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_services_blocks_hero_slides_secondary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__services_v_blocks_hero_slides_primary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__services_v_blocks_hero_slides_secondary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_hero_slides_primary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_hero_slides_secondary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_hero_slides_primary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_hero_slides_secondary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_case_studies_blocks_hero_slides_primary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_case_studies_blocks_hero_slides_secondary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__case_studies_v_blocks_hero_slides_primary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__case_studies_v_blocks_hero_slides_secondary_cta_type" AS ENUM('reference', 'custom');
  ALTER TYPE "public"."enum_pages_blocks_hero_variant" ADD VALUE 'slider' BEFORE 'minimal';
  ALTER TYPE "public"."enum__pages_v_blocks_hero_variant" ADD VALUE 'slider' BEFORE 'minimal';
  ALTER TYPE "public"."enum_services_blocks_hero_variant" ADD VALUE 'slider' BEFORE 'minimal';
  ALTER TYPE "public"."enum__services_v_blocks_hero_variant" ADD VALUE 'slider' BEFORE 'minimal';
  ALTER TYPE "public"."enum_posts_blocks_hero_variant" ADD VALUE 'slider' BEFORE 'minimal';
  ALTER TYPE "public"."enum__posts_v_blocks_hero_variant" ADD VALUE 'slider' BEFORE 'minimal';
  ALTER TYPE "public"."enum_case_studies_blocks_hero_variant" ADD VALUE 'slider' BEFORE 'minimal';
  ALTER TYPE "public"."enum__case_studies_v_blocks_hero_variant" ADD VALUE 'slider' BEFORE 'minimal';
  CREATE TABLE "pages_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"media_id" integer,
  	"primary_cta_type" "enum_pages_blocks_hero_slides_primary_cta_type" DEFAULT 'reference',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_pages_blocks_hero_slides_secondary_cta_type" DEFAULT 'reference',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"media_id" integer,
  	"primary_cta_type" "enum__pages_v_blocks_hero_slides_primary_cta_type" DEFAULT 'reference',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum__pages_v_blocks_hero_slides_secondary_cta_type" DEFAULT 'reference',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "services_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"media_id" integer,
  	"primary_cta_type" "enum_services_blocks_hero_slides_primary_cta_type" DEFAULT 'reference',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_services_blocks_hero_slides_secondary_cta_type" DEFAULT 'reference',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar
  );
  
  CREATE TABLE "_services_v_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"media_id" integer,
  	"primary_cta_type" "enum__services_v_blocks_hero_slides_primary_cta_type" DEFAULT 'reference',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum__services_v_blocks_hero_slides_secondary_cta_type" DEFAULT 'reference',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "posts_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"media_id" integer,
  	"primary_cta_type" "enum_posts_blocks_hero_slides_primary_cta_type" DEFAULT 'reference',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_posts_blocks_hero_slides_secondary_cta_type" DEFAULT 'reference',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"media_id" integer,
  	"primary_cta_type" "enum__posts_v_blocks_hero_slides_primary_cta_type" DEFAULT 'reference',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum__posts_v_blocks_hero_slides_secondary_cta_type" DEFAULT 'reference',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "case_studies_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"media_id" integer,
  	"primary_cta_type" "enum_case_studies_blocks_hero_slides_primary_cta_type" DEFAULT 'reference',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_case_studies_blocks_hero_slides_secondary_cta_type" DEFAULT 'reference',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"media_id" integer,
  	"primary_cta_type" "enum__case_studies_v_blocks_hero_slides_primary_cta_type" DEFAULT 'reference',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum__case_studies_v_blocks_hero_slides_secondary_cta_type" DEFAULT 'reference',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "autoplay" boolean DEFAULT true;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "interval" numeric DEFAULT 7;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "autoplay" boolean DEFAULT true;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "interval" numeric DEFAULT 7;
  ALTER TABLE "services_blocks_hero" ADD COLUMN "autoplay" boolean DEFAULT true;
  ALTER TABLE "services_blocks_hero" ADD COLUMN "interval" numeric DEFAULT 7;
  ALTER TABLE "_services_v_blocks_hero" ADD COLUMN "autoplay" boolean DEFAULT true;
  ALTER TABLE "_services_v_blocks_hero" ADD COLUMN "interval" numeric DEFAULT 7;
  ALTER TABLE "posts_blocks_hero" ADD COLUMN "autoplay" boolean DEFAULT true;
  ALTER TABLE "posts_blocks_hero" ADD COLUMN "interval" numeric DEFAULT 7;
  ALTER TABLE "_posts_v_blocks_hero" ADD COLUMN "autoplay" boolean DEFAULT true;
  ALTER TABLE "_posts_v_blocks_hero" ADD COLUMN "interval" numeric DEFAULT 7;
  ALTER TABLE "case_studies_blocks_hero" ADD COLUMN "autoplay" boolean DEFAULT true;
  ALTER TABLE "case_studies_blocks_hero" ADD COLUMN "interval" numeric DEFAULT 7;
  ALTER TABLE "_case_studies_v_blocks_hero" ADD COLUMN "autoplay" boolean DEFAULT true;
  ALTER TABLE "_case_studies_v_blocks_hero" ADD COLUMN "interval" numeric DEFAULT 7;
  ALTER TABLE "pages_blocks_hero_slides" ADD CONSTRAINT "pages_blocks_hero_slides_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_slides" ADD CONSTRAINT "pages_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_slides" ADD CONSTRAINT "_pages_v_blocks_hero_slides_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_slides" ADD CONSTRAINT "_pages_v_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_hero_slides" ADD CONSTRAINT "services_blocks_hero_slides_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_hero_slides" ADD CONSTRAINT "services_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero_slides" ADD CONSTRAINT "_services_v_blocks_hero_slides_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero_slides" ADD CONSTRAINT "_services_v_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_hero_slides" ADD CONSTRAINT "posts_blocks_hero_slides_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_hero_slides" ADD CONSTRAINT "posts_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_hero_slides" ADD CONSTRAINT "_posts_v_blocks_hero_slides_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_hero_slides" ADD CONSTRAINT "_posts_v_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_hero_slides" ADD CONSTRAINT "case_studies_blocks_hero_slides_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_hero_slides" ADD CONSTRAINT "case_studies_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_hero_slides" ADD CONSTRAINT "_case_studies_v_blocks_hero_slides_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_hero_slides" ADD CONSTRAINT "_case_studies_v_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_slides_order_idx" ON "pages_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_slides_parent_id_idx" ON "pages_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_slides_media_idx" ON "pages_blocks_hero_slides" USING btree ("media_id");
  CREATE INDEX "_pages_v_blocks_hero_slides_order_idx" ON "_pages_v_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_slides_parent_id_idx" ON "_pages_v_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_slides_media_idx" ON "_pages_v_blocks_hero_slides" USING btree ("media_id");
  CREATE INDEX "services_blocks_hero_slides_order_idx" ON "services_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "services_blocks_hero_slides_parent_id_idx" ON "services_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_hero_slides_media_idx" ON "services_blocks_hero_slides" USING btree ("media_id");
  CREATE INDEX "_services_v_blocks_hero_slides_order_idx" ON "_services_v_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_hero_slides_parent_id_idx" ON "_services_v_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_hero_slides_media_idx" ON "_services_v_blocks_hero_slides" USING btree ("media_id");
  CREATE INDEX "posts_blocks_hero_slides_order_idx" ON "posts_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "posts_blocks_hero_slides_parent_id_idx" ON "posts_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_hero_slides_media_idx" ON "posts_blocks_hero_slides" USING btree ("media_id");
  CREATE INDEX "_posts_v_blocks_hero_slides_order_idx" ON "_posts_v_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_hero_slides_parent_id_idx" ON "_posts_v_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_hero_slides_media_idx" ON "_posts_v_blocks_hero_slides" USING btree ("media_id");
  CREATE INDEX "case_studies_blocks_hero_slides_order_idx" ON "case_studies_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_hero_slides_parent_id_idx" ON "case_studies_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_hero_slides_media_idx" ON "case_studies_blocks_hero_slides" USING btree ("media_id");
  CREATE INDEX "_case_studies_v_blocks_hero_slides_order_idx" ON "_case_studies_v_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_hero_slides_parent_id_idx" ON "_case_studies_v_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_hero_slides_media_idx" ON "_case_studies_v_blocks_hero_slides" USING btree ("media_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_hero_slides" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_slides" CASCADE;
  DROP TABLE "services_blocks_hero_slides" CASCADE;
  DROP TABLE "_services_v_blocks_hero_slides" CASCADE;
  DROP TABLE "posts_blocks_hero_slides" CASCADE;
  DROP TABLE "_posts_v_blocks_hero_slides" CASCADE;
  DROP TABLE "case_studies_blocks_hero_slides" CASCADE;
  DROP TABLE "_case_studies_v_blocks_hero_slides" CASCADE;
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::text;
  DROP TYPE "public"."enum_pages_blocks_hero_variant";
  CREATE TYPE "public"."enum_pages_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'minimal');
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::"public"."enum_pages_blocks_hero_variant";
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_pages_blocks_hero_variant" USING "variant"::"public"."enum_pages_blocks_hero_variant";
  ALTER TABLE "_pages_v_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::text;
  DROP TYPE "public"."enum__pages_v_blocks_hero_variant";
  CREATE TYPE "public"."enum__pages_v_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'minimal');
  ALTER TABLE "_pages_v_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::"public"."enum__pages_v_blocks_hero_variant";
  ALTER TABLE "_pages_v_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__pages_v_blocks_hero_variant" USING "variant"::"public"."enum__pages_v_blocks_hero_variant";
  ALTER TABLE "services_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "services_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::text;
  DROP TYPE "public"."enum_services_blocks_hero_variant";
  CREATE TYPE "public"."enum_services_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'minimal');
  ALTER TABLE "services_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::"public"."enum_services_blocks_hero_variant";
  ALTER TABLE "services_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_services_blocks_hero_variant" USING "variant"::"public"."enum_services_blocks_hero_variant";
  ALTER TABLE "_services_v_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_services_v_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::text;
  DROP TYPE "public"."enum__services_v_blocks_hero_variant";
  CREATE TYPE "public"."enum__services_v_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'minimal');
  ALTER TABLE "_services_v_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::"public"."enum__services_v_blocks_hero_variant";
  ALTER TABLE "_services_v_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__services_v_blocks_hero_variant" USING "variant"::"public"."enum__services_v_blocks_hero_variant";
  ALTER TABLE "posts_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "posts_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::text;
  DROP TYPE "public"."enum_posts_blocks_hero_variant";
  CREATE TYPE "public"."enum_posts_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'minimal');
  ALTER TABLE "posts_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::"public"."enum_posts_blocks_hero_variant";
  ALTER TABLE "posts_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_posts_blocks_hero_variant" USING "variant"::"public"."enum_posts_blocks_hero_variant";
  ALTER TABLE "_posts_v_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_posts_v_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::text;
  DROP TYPE "public"."enum__posts_v_blocks_hero_variant";
  CREATE TYPE "public"."enum__posts_v_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'minimal');
  ALTER TABLE "_posts_v_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::"public"."enum__posts_v_blocks_hero_variant";
  ALTER TABLE "_posts_v_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__posts_v_blocks_hero_variant" USING "variant"::"public"."enum__posts_v_blocks_hero_variant";
  ALTER TABLE "case_studies_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "case_studies_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::text;
  DROP TYPE "public"."enum_case_studies_blocks_hero_variant";
  CREATE TYPE "public"."enum_case_studies_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'minimal');
  ALTER TABLE "case_studies_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::"public"."enum_case_studies_blocks_hero_variant";
  ALTER TABLE "case_studies_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_case_studies_blocks_hero_variant" USING "variant"::"public"."enum_case_studies_blocks_hero_variant";
  ALTER TABLE "_case_studies_v_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_case_studies_v_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::text;
  DROP TYPE "public"."enum__case_studies_v_blocks_hero_variant";
  CREATE TYPE "public"."enum__case_studies_v_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'minimal');
  ALTER TABLE "_case_studies_v_blocks_hero" ALTER COLUMN "variant" SET DEFAULT 'split'::"public"."enum__case_studies_v_blocks_hero_variant";
  ALTER TABLE "_case_studies_v_blocks_hero" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__case_studies_v_blocks_hero_variant" USING "variant"::"public"."enum__case_studies_v_blocks_hero_variant";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "autoplay";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "interval";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "autoplay";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "interval";
  ALTER TABLE "services_blocks_hero" DROP COLUMN "autoplay";
  ALTER TABLE "services_blocks_hero" DROP COLUMN "interval";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN "autoplay";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN "interval";
  ALTER TABLE "posts_blocks_hero" DROP COLUMN "autoplay";
  ALTER TABLE "posts_blocks_hero" DROP COLUMN "interval";
  ALTER TABLE "_posts_v_blocks_hero" DROP COLUMN "autoplay";
  ALTER TABLE "_posts_v_blocks_hero" DROP COLUMN "interval";
  ALTER TABLE "case_studies_blocks_hero" DROP COLUMN "autoplay";
  ALTER TABLE "case_studies_blocks_hero" DROP COLUMN "interval";
  ALTER TABLE "_case_studies_v_blocks_hero" DROP COLUMN "autoplay";
  ALTER TABLE "_case_studies_v_blocks_hero" DROP COLUMN "interval";
  DROP TYPE "public"."enum_pages_blocks_hero_slides_primary_cta_type";
  DROP TYPE "public"."enum_pages_blocks_hero_slides_secondary_cta_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_slides_primary_cta_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_slides_secondary_cta_type";
  DROP TYPE "public"."enum_services_blocks_hero_slides_primary_cta_type";
  DROP TYPE "public"."enum_services_blocks_hero_slides_secondary_cta_type";
  DROP TYPE "public"."enum__services_v_blocks_hero_slides_primary_cta_type";
  DROP TYPE "public"."enum__services_v_blocks_hero_slides_secondary_cta_type";
  DROP TYPE "public"."enum_posts_blocks_hero_slides_primary_cta_type";
  DROP TYPE "public"."enum_posts_blocks_hero_slides_secondary_cta_type";
  DROP TYPE "public"."enum__posts_v_blocks_hero_slides_primary_cta_type";
  DROP TYPE "public"."enum__posts_v_blocks_hero_slides_secondary_cta_type";
  DROP TYPE "public"."enum_case_studies_blocks_hero_slides_primary_cta_type";
  DROP TYPE "public"."enum_case_studies_blocks_hero_slides_secondary_cta_type";
  DROP TYPE "public"."enum__case_studies_v_blocks_hero_slides_primary_cta_type";
  DROP TYPE "public"."enum__case_studies_v_blocks_hero_slides_secondary_cta_type";`)
}

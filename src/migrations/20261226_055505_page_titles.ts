import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

/*
 * Adds the "Page titles" collection (src/collections/PageSeo.ts), with one empty row
 * per fixed page. Empty means the built-in text in src/content/seo.ts still shows, so
 * this changes nothing on the site by itself. A new fixed page needs a row here too.
 */

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "page_seo" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"page" varchar NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "page_seo_id" integer;
  CREATE UNIQUE INDEX "page_seo_page_idx" ON "page_seo" USING btree ("page");
  CREATE INDEX "page_seo_updated_at_idx" ON "page_seo" USING btree ("updated_at");
  CREATE INDEX "page_seo_created_at_idx" ON "page_seo" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_page_seo_fk" FOREIGN KEY ("page_seo_id") REFERENCES "public"."page_seo"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_page_seo_id_idx" ON "payload_locked_documents_rels" USING btree ("page_seo_id");`)
  await db.execute(sql`
   INSERT INTO "page_seo" ("page") VALUES
    ('/'), ('/services'), ('/how-we-work'), ('/products'), ('/case-studies'), ('/blog'), ('/team'), ('/contact'), ('/privacy');`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_seo" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "page_seo" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_page_seo_fk";
  
  DROP INDEX "payload_locked_documents_rels_page_seo_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "page_seo_id";`)
}

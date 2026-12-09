CREATE TYPE "public"."glass_type" AS ENUM('coupe', 'goblet', 'highball');--> statement-breakpoint
CREATE TYPE "public"."preparation_method" AS ENUM('stir', 'shake', 'build');--> statement-breakpoint
CREATE TYPE "public"."unit_type" AS ENUM('ml', 'dash', 'piece');--> statement-breakpoint
CREATE TABLE "cocktail_ingredients" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "cocktail_ingredients_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"cocktail_id" uuid NOT NULL,
	"ingredient_id" integer NOT NULL,
	"amount" numeric(6, 2),
	"unit" "unit_type",
	"note" text,
	"position" integer NOT NULL,
	CONSTRAINT "cocktail_ingredients_cocktail_id_ingredient_id_unique" UNIQUE("cocktail_id","ingredient_id"),
	CONSTRAINT "cocktail_ingredients_cocktail_id_position_unique" UNIQUE("cocktail_id","position")
);
--> statement-breakpoint
CREATE TABLE "cocktail_tags" (
	"cocktail_id" uuid NOT NULL,
	"tag_id" integer NOT NULL,
	CONSTRAINT "cocktail_tags_cocktail_id_tag_id_pk" PRIMARY KEY("cocktail_id","tag_id")
);
--> statement-breakpoint
CREATE TABLE "cocktails" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"image_url" text NOT NULL,
	"glass" "glass_type",
	"method" "preparation_method",
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "cocktails_slug_unique" UNIQUE("slug"),
	CONSTRAINT "cocktails_name_unique" UNIQUE("name"),
	CONSTRAINT "cocktails_slug_format" CHECK ("cocktails"."slug" ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);
--> statement-breakpoint
CREATE TABLE "ingredients" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "ingredients_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" text NOT NULL,
	CONSTRAINT "ingredients_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "tags" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "tags_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" text NOT NULL,
	CONSTRAINT "tags_name_unique" UNIQUE("name")
);
--> statement-breakpoint
ALTER TABLE "cocktail_ingredients" ADD CONSTRAINT "cocktail_ingredients_cocktail_id_cocktails_id_fk" FOREIGN KEY ("cocktail_id") REFERENCES "public"."cocktails"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cocktail_ingredients" ADD CONSTRAINT "cocktail_ingredients_ingredient_id_ingredients_id_fk" FOREIGN KEY ("ingredient_id") REFERENCES "public"."ingredients"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cocktail_tags" ADD CONSTRAINT "cocktail_tags_cocktail_id_cocktails_id_fk" FOREIGN KEY ("cocktail_id") REFERENCES "public"."cocktails"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cocktail_tags" ADD CONSTRAINT "cocktail_tags_tag_id_tags_id_fk" FOREIGN KEY ("tag_id") REFERENCES "public"."tags"("id") ON DELETE no action ON UPDATE no action;
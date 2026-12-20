import {
  check,
  integer,
  numeric,
  unique,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const glassType = pgEnum("glass_type", [
  "coupe",
  "goblet",
  "highball",
  "rocks",
  "flute",
  "wine_glass",
  "mug",
  "copper_mug",
  "julep_cup",
]);

export const unitType = pgEnum("unit_type", ["ml", "dash", "piece"]);

export const preparationMethod = pgEnum("preparation_method", [
  "stir",
  "shake",
  "build",
  "blend",
]);

export const cocktails = pgTable(
  "cocktails",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull().unique(),
    name: text("name").notNull().unique(),
    imageUrl: text("image_url").notNull(),
    glass: glassType("glass"),
    method: preparationMethod("method"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    check(
      "cocktails_slug_format",
      sql`${table.slug} ~ '^[a-z0-9]+(-[a-z0-9]+)*$'`,
    ),
  ],
);

export const ingredients = pgTable("ingredients", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: text("name").notNull().unique(),
});

export const tags = pgTable("tags", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: text("name").notNull().unique(),
});

export const cocktailIngredients = pgTable(
  "cocktail_ingredients",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    cocktailId: uuid("cocktail_id")
      .notNull()
      .references(() => cocktails.id, { onDelete: "cascade" }),
    ingredientId: integer("ingredient_id")
      .notNull()
      .references(() => ingredients.id),
    amount: numeric("amount", { precision: 6, scale: 2 }),
    unit: unitType("unit"),
    note: text("note"),
    position: integer("position").notNull(),
  },
  (table) => [
    unique().on(table.cocktailId, table.ingredientId),
    unique().on(table.cocktailId, table.position),
  ],
);

export const cocktailTags = pgTable(
  "cocktail_tags",
  {
    cocktailId: uuid("cocktail_id")
      .notNull()
      .references(() => cocktails.id, { onDelete: "cascade" }),
    tagId: integer("tag_id")
      .notNull()
      .references(() => tags.id),
  },
  (table) => [primaryKey({ columns: [table.cocktailId, table.tagId] })],
);

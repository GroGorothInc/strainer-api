import { withDatabase } from "../shared/with-database";
import {
  cocktailIngredients as cocktailIngredientsTable,
  cocktails as cocktailsTable,
  ingredients as ingredientsTable,
  tags as tagsTable,
  cocktailTags as cocktailTagsTable,
} from "../../schema";

import {
  cocktailIngredients,
  cocktails,
  cocktailTags,
  ingredients,
  tags,
} from "./seed-data";

withDatabase(async (db) => {
  for (const cocktail of cocktails) {
    await db
      .insert(cocktailsTable)
      .values(cocktail)
      .onConflictDoUpdate({
        target: cocktailsTable.slug,
        set: {
          name: cocktail.name,
          imageUrl: cocktail.imageUrl,
          glass: cocktail.glass,
          method: cocktail.method,
        },
      });
  }
  for (const ingredient of ingredients) {
    await db
      .insert(ingredientsTable)
      .values(ingredient)
      .onConflictDoUpdate({
        target: ingredientsTable.name,
        set: { name: ingredient.name },
      });
  }
  const savedCocktails = await db.select().from(cocktailsTable);
  const savedIngredients = await db.select().from(ingredientsTable);

  const cocktailIds = new Map(
    savedCocktails.map((cocktail) => [cocktail.slug, cocktail.id]),
  );

  const ingredientIds = new Map(
    savedIngredients.map((ingredient) => [ingredient.name, ingredient.id]),
  );

  for (const item of cocktailIngredients) {
    const cocktailId = cocktailIds.get(item.cocktailSlug);
    const ingredientId = ingredientIds.get(item.ingredientName);

    if (cocktailId === undefined || ingredientId === undefined) {
      throw new Error(
        `Cocktail or ingredient not found: ${item.cocktailSlug} — ${item.ingredientName}`,
      );
    }

    await db
      .insert(cocktailIngredientsTable)
      .values({
        cocktailId,
        ingredientId,
        amount: item.amount,
        unit: item.unit,
        position: item.position,
      })
      .onConflictDoUpdate({
        target: [
          cocktailIngredientsTable.cocktailId,
          cocktailIngredientsTable.ingredientId,
        ],
        set: {
          amount: item.amount,
          unit: item.unit,
          position: item.position,
        },
      });
  }

  for (const tag of tags) {
    await db
      .insert(tagsTable)
      .values(tag)
      .onConflictDoUpdate({
        target: tagsTable.name,
        set: { name: tag.name },
      });
  }

  const savedTags = await db.select().from(tagsTable);

  const tagIds = new Map(savedTags.map((tag) => [tag.name, tag.id]));

  for (const item of cocktailTags) {
    const cocktailId = cocktailIds.get(item.cocktailSlug);
    const tagId = tagIds.get(item.tagName);

    if (cocktailId === undefined || tagId === undefined) {
      throw new Error(
        `Cocktail or tag not found: ${item.cocktailSlug} — ${item.tagName}`,
      );
    }

    await db
      .insert(cocktailTagsTable)
      .values({ cocktailId, tagId })
      .onConflictDoNothing({
        target: [cocktailTagsTable.cocktailId, cocktailTagsTable.tagId],
      });
  }
}).catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});

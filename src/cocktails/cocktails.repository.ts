import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../database/database.service";
import { eq } from "drizzle-orm";
import {
  cocktailIngredients,
  cocktailTags,
  cocktails,
  ingredients,
  tags,
} from "../database/schema";

@Injectable()
export class CocktailsRepository {
  constructor(private readonly databaseService: DatabaseService) {}

  findAll() {
    return this.databaseService.db
      .select({
        id: cocktails.id,
        slug: cocktails.slug,
        name: cocktails.name,
        imageUrl: cocktails.imageUrl,
        glass: cocktails.glass,
        method: cocktails.method,
      })
      .from(cocktails)
      .orderBy(cocktails.name);
  }

  findTags() {
    return this.databaseService.db
      .select({
        cocktailId: cocktailTags.cocktailId,
        name: tags.name,
      })
      .from(cocktailTags)
      .innerJoin(tags, eq(cocktailTags.tagId, tags.id))
      .orderBy(tags.name);
  }

  findIngredients() {
    return this.databaseService.db
      .select({
        cocktailId: cocktailIngredients.cocktailId,
        name: ingredients.name,
        amount: cocktailIngredients.amount,
        unit: cocktailIngredients.unit,
        note: cocktailIngredients.note,
      })
      .from(cocktailIngredients)
      .innerJoin(
        ingredients,
        eq(cocktailIngredients.ingredientId, ingredients.id),
      )
      .orderBy(cocktailIngredients.position);
  }
}

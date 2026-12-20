import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../database/database.service";
import { eq, ilike, count } from "drizzle-orm";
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

  async findAll(q?: string, page = 1, size?: number) {
    const search = q?.trim();
    const escapedSearch = search?.replace(/[%_\\]/g, (char) => `\\${char}`);
    const nameFilter = escapedSearch
      ? ilike(cocktails.name, `%${escapedSearch}%`)
      : undefined;
    const [{ totalItems }] = await this.databaseService.db
      .select({ totalItems: count() })
      .from(cocktails)
      .where(nameFilter);

    const query = this.databaseService.db
      .select({
        id: cocktails.id,
        slug: cocktails.slug,
        name: cocktails.name,
        imageUrl: cocktails.imageUrl,
        glass: cocktails.glass,
        method: cocktails.method,
      })
      .from(cocktails)
      .where(nameFilter)
      .orderBy(cocktails.name);

    const rows =
      size === undefined
        ? await query
        : await query.limit(size).offset((page - 1) * size);

    return { rows, totalItems };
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

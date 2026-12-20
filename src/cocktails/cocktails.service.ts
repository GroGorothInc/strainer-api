import { Injectable } from "@nestjs/common";
import { CocktailsRepository } from "./cocktails.repository";
import type { PaginatedResponse } from "../pagination/paginated-response";

@Injectable()
export class CocktailsService {
  constructor(private readonly cocktailsRepository: CocktailsRepository) {}

  async findAll(q?: string, page = 1, size?: number) {
    const { rows: cocktails, totalItems } =
      await this.cocktailsRepository.findAll(q, page, size);
    const tags = await this.cocktailsRepository.findTags();
    const ingredients = await this.cocktailsRepository.findIngredients();

    const items = cocktails.map(({ id, ...cocktail }) => ({
      ...cocktail,
      tags: tags.filter((tag) => tag.cocktailId === id).map((tag) => tag.name),
      ingredients: ingredients
        .filter((ingredient) => ingredient.cocktailId === id)
        .map((ingredient) => ({
          name: ingredient.name,
          amount: ingredient.amount === null ? null : Number(ingredient.amount),
          unit: ingredient.unit,
          note: ingredient.note,
        })),
    }));
    const response: PaginatedResponse<(typeof items)[number]> = {
      items,
      page,
      size: size ?? totalItems,
      totalItems,
    };

    return response;
  }
}

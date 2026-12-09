import { Injectable } from "@nestjs/common";
import { CocktailsRepository } from "./cocktails.repository";

@Injectable()
export class CocktailsService {
  constructor(private readonly cocktailsRepository: CocktailsRepository) {}

  async findAll() {
    const cocktails = await this.cocktailsRepository.findAll();
    const tags = await this.cocktailsRepository.findTags();
    const ingredients = await this.cocktailsRepository.findIngredients();

    return cocktails.map(({ id, ...cocktail }) => ({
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
  }
}

import { Controller, Get } from "@nestjs/common";
import { CocktailsService } from "./cocktails.service";

@Controller("cocktails")
export class CocktailsController {
  constructor(private readonly cocktailsService: CocktailsService) {}

  @Get()
  findAll() {
    return this.cocktailsService.findAll();
  }
}

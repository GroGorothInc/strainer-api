import { Controller, Get, Query } from "@nestjs/common";
import { parsePaginationQuery } from "../pagination/parse-pagination-query";
import { CocktailsService } from "./cocktails.service";

@Controller("cocktails")
export class CocktailsController {
  constructor(private readonly cocktailsService: CocktailsService) {}

  @Get()
  findAll(
    @Query("q") q?: string,
    @Query("page") rawPage?: string,
    @Query("size") rawSize?: string,
  ) {
    const { page, size } = parsePaginationQuery(rawPage, rawSize);
    return this.cocktailsService.findAll(q, page, size);
  }
}

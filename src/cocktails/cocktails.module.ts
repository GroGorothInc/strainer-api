import { Module } from "@nestjs/common";
import { CocktailsController } from "./cocktails.controller";
import { CocktailsService } from "./cocktails.service";
import { CocktailsRepository } from "./cocktails.repository";
import { DatabaseModule } from "../database/database.module";

@Module({
  imports: [DatabaseModule],
  controllers: [CocktailsController],
  providers: [CocktailsService, CocktailsRepository],
})
export class CocktailsModule {}

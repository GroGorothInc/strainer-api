import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { ConfigModule } from "@nestjs/config";
import { CocktailsModule } from "./cocktails/cocktails.module";
import { DatabaseModule } from "./database/database.module";

@Module({
  imports: [ConfigModule.forRoot(), DatabaseModule, CocktailsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

import { Module } from "@nestjs/common";
import { DatabaseService } from "./database.service";
import { ConfigModule } from "@nestjs/config";
import { APP_FILTER } from "@nestjs/core";
import { DatabaseExceptionFilter } from "./database-exception.filter";

@Module({
  imports: [ConfigModule],
  providers: [
    DatabaseService,
    {
      provide: APP_FILTER,
      useClass: DatabaseExceptionFilter,
    },
  ],
  exports: [DatabaseService],
})
export class DatabaseModule {}

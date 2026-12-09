import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { drizzle } from "drizzle-orm/node-postgres";

@Injectable()
export class DatabaseService {
  private readonly logger = new Logger(DatabaseService.name);
  private readonly databaseUrl: string;
  readonly db: ReturnType<typeof drizzle>;

  constructor(private readonly configService: ConfigService) {
    this.databaseUrl = this.configService.getOrThrow<string>("DATABASE_URL");
    this.db = drizzle(this.databaseUrl);
    this.db.$client.on("error", (error: Error) => {
      this.logger.error("Unexpected database connection error", error.stack);
    });
  }

  async onModuleInit() {
    await this.db.execute("SELECT 1");
  }

  async onModuleDestroy() {
    await this.db.$client.end();
  }
}

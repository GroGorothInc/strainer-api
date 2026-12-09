import { withDatabase } from "./shared/with-database";
import { migrate } from "drizzle-orm/node-postgres/migrator";

withDatabase(async (db) => {
  await migrate(db, { migrationsFolder: "./drizzle" });
}).catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});

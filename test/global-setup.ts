import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { sql } from "drizzle-orm";

export async function setup() {
  const testDatabaseUrl = process.env.TEST_DATABASE_URL;

  if (!testDatabaseUrl) {
    throw new Error("TEST_DATABASE_URL is required");
  }

  const url = new URL(testDatabaseUrl);

  if (url.pathname !== "/strainer_test") {
    throw new Error("TEST_DATABASE_URL must point to strainer_test");
  }

  const db = drizzle(testDatabaseUrl);

  try {
    await migrate(db, { migrationsFolder: "./drizzle" });

    await db.execute(sql`
      TRUNCATE TABLE
        cocktail_ingredients,
        cocktail_tags,
        cocktails,
        ingredients,
        tags
      RESTART IDENTITY
    `);
  } finally {
    await db.$client.end();
  }
}

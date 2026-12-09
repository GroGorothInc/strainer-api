import { drizzle } from "drizzle-orm/node-postgres";

export async function withDatabase(
  action: (db: ReturnType<typeof drizzle>) => Promise<void>,
) {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required");
  }
  const db = drizzle(databaseUrl);
  try {
    await action(db);
  } finally {
    await db.$client.end();
  }
}

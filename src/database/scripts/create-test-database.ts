import { Client } from "pg";

async function main() {
  const testDatabaseUrl = process.env.TEST_DATABASE_URL;

  if (!testDatabaseUrl) {
    throw new Error("TEST_DATABASE_URL is required");
  }

  const url = new URL(testDatabaseUrl);
  const databaseName = url.pathname.slice(1);

  if (databaseName !== "strainer_test") {
    throw new Error("TEST_DATABASE_URL must point to strainer_test");
  }

  url.pathname = "/postgres";

  const client = new Client({
    connectionString: url.toString(),
  });

  await client.connect();

  try {
    const result = await client.query(
      "SELECT 1 FROM pg_database WHERE datname = $1",
      [databaseName],
    );

    if (result.rowCount === 0) {
      await client.query("CREATE DATABASE strainer_test");
    }
  } finally {
    await client.end();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});

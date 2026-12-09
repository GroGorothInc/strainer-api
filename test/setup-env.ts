const testDatabaseUrl = process.env.TEST_DATABASE_URL;

if (!testDatabaseUrl) {
  throw new Error("TEST_DATABASE_URL is required");
}

const url = new URL(testDatabaseUrl);

if (url.pathname !== "/strainer_test") {
  throw new Error("TEST_DATABASE_URL must point to strainer_test");
}

process.env.DATABASE_URL = testDatabaseUrl;

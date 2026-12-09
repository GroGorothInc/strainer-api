import { Client } from "pg";

describe("Test database", () => {
  it("connects to strainer_test", async () => {
    const client = new Client({
      connectionString: process.env.DATABASE_URL,
    });

    await client.connect();

    try {
      const result = await client.query<{ name: string }>(
        "SELECT current_database() AS name",
      );

      expect(result.rows[0].name).toBe("strainer_test");
    } finally {
      await client.end();
    }
  });
});

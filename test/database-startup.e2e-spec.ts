import { Test } from "@nestjs/testing";
import { AppModule } from "../src/app.module";
import { ConfigService } from "@nestjs/config";

describe("Application startup", () => {
  it("fails when the database is unavailable", async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(ConfigService)
      .useValue({
        getOrThrow: () => "postgresql://test:test@127.0.0.1:1/test",
      })
      .compile();

    const app = moduleFixture.createNestApplication();

    try {
      await expect(app.init()).rejects.toThrow();
    } finally {
      await app.close();
    }
  });
});

import { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { App } from "supertest/types";
import { AppModule } from "../src/app.module";
import request from "supertest";
import { DatabaseService } from "../src/database/database.service";
import {
  cocktailIngredients,
  cocktailTags,
  cocktails,
  ingredients,
  tags,
} from "../src/database/schema";
import { vi } from "vitest";
import { CocktailsRepository } from "../src/cocktails/cocktails.repository";

describe("Cocktails (e2e)", () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it("returns cocktails from the database", async () => {
    const database = app.get(DatabaseService);

    await database.db.delete(cocktails);
    await database.db.delete(ingredients);
    await database.db.delete(tags);

    const [cocktail] = await database.db
      .insert(cocktails)
      .values({
        slug: "test-cocktail",
        name: "Test Cocktail",
        imageUrl: "https://example.com/cocktail.jpg",
        glass: "coupe",
        method: "stir",
      })
      .returning();

    const [ingredient] = await database.db
      .insert(ingredients)
      .values({ name: "Test ingredient" })
      .returning();

    const [anotherIngredient] = await database.db
      .insert(ingredients)
      .values({ name: "Another ingredient" })
      .returning();

    const [tag] = await database.db
      .insert(tags)
      .values({ name: "classic" })
      .returning();

    const [anotherTag] = await database.db
      .insert(tags)
      .values({ name: "aperitif" })
      .returning();

    await database.db.insert(cocktailIngredients).values({
      cocktailId: cocktail.id,
      ingredientId: ingredient.id,
      amount: "50",
      unit: "ml",
      position: 1,
    });

    await database.db.insert(cocktailIngredients).values({
      cocktailId: cocktail.id,
      ingredientId: anotherIngredient.id,
      note: "to taste",
      position: 0,
    });

    await database.db.insert(cocktailTags).values({
      cocktailId: cocktail.id,
      tagId: tag.id,
    });

    await database.db.insert(cocktailTags).values({
      cocktailId: cocktail.id,
      tagId: anotherTag.id,
    });

    await request(app.getHttpServer())
      .get("/cocktails")
      .expect(200)
      .expect({
        items: [
          {
            slug: "test-cocktail",
            name: "Test Cocktail",
            imageUrl: "https://example.com/cocktail.jpg",
            glass: "coupe",
            method: "stir",
            tags: ["aperitif", "classic"],
            ingredients: [
              {
                name: "Another ingredient",
                amount: null,
                unit: null,
                note: "to taste",
              },
              {
                name: "Test ingredient",
                amount: 50,
                unit: "ml",
                note: null,
              },
            ],
          },
        ],
        page: 1,
        size: 1,
        totalItems: 1,
      });
  });

  it("returns an empty page when the catalog is empty", async () => {
    const database = app.get(DatabaseService);

    await database.db.delete(cocktails);

    await request(app.getHttpServer()).get("/cocktails").expect(200).expect({
      items: [],
      page: 1,
      size: 0,
      totalItems: 0,
    });
  });

  it("sorts cocktails by name", async () => {
    const database = app.get(DatabaseService);

    await database.db.delete(cocktails);
    await database.db.delete(tags);
    const insertedCocktails = await database.db
      .insert(cocktails)
      .values([
        {
          slug: "zulu",
          name: "Zulu",
          imageUrl: "https://example.com/zulu.jpg",
        },
        {
          slug: "alpha",
          name: "Alpha",
          imageUrl: "https://example.com/alpha.jpg",
        },
      ])
      .returning();

    const alpha = insertedCocktails.find(
      (cocktail) => cocktail.slug === "alpha",
    );

    if (!alpha) {
      throw new Error("Alpha cocktail was not created");
    }

    const [tag] = await database.db
      .insert(tags)
      .values({ name: "alpha-only" })
      .returning();

    await database.db.insert(cocktailTags).values({
      cocktailId: alpha.id,
      tagId: tag.id,
    });

    const [ingredient] = await database.db
      .insert(ingredients)
      .values({ name: "Alpha ingredient" })
      .onConflictDoUpdate({
        target: ingredients.name,
        set: { name: "Alpha ingredient" },
      })
      .returning();

    await database.db.insert(cocktailIngredients).values({
      cocktailId: alpha.id,
      ingredientId: ingredient.id,
      position: 0,
    });

    await request(app.getHttpServer())
      .get("/cocktails")
      .expect(200)
      .expect({
        items: [
          {
            slug: "alpha",
            name: "Alpha",
            imageUrl: "https://example.com/alpha.jpg",
            glass: null,
            method: null,
            tags: ["alpha-only"],
            ingredients: [
              {
                name: "Alpha ingredient",
                amount: null,
                unit: null,
                note: null,
              },
            ],
          },
          {
            slug: "zulu",
            name: "Zulu",
            imageUrl: "https://example.com/zulu.jpg",
            glass: null,
            method: null,
            tags: [],
            ingredients: [],
          },
        ],
        page: 1,
        size: 2,
        totalItems: 2,
      });
  });

  it("returns the requested page and total count for a case-insensitive name search", async () => {
    const database = app.get(DatabaseService);
    const imageUrl = "https://example.com/cocktail.jpg";

    await database.db.delete(cocktails);
    await database.db.insert(cocktails).values([
      { slug: "whiskey-smash", name: "Whiskey Smash", imageUrl },
      { slug: "gin-tonic", name: "Gin Tonic", imageUrl },
      { slug: "basil-smash", name: "Basil Smash", imageUrl },
    ]);

    await request(app.getHttpServer())
      .get("/cocktails")
      .query({ q: "  mAs  ", page: 2, size: 1 })
      .expect(200)
      .expect({
        items: [
          {
            slug: "whiskey-smash",
            name: "Whiskey Smash",
            imageUrl,
            glass: null,
            method: null,
            tags: [],
            ingredients: [],
          },
        ],
        page: 2,
        size: 1,
        totalItems: 2,
      });
  });

  it("returns consecutive search pages in name order and preserves pagination metadata", async () => {
    const database = app.get(DatabaseService);
    const imageUrl = "https://example.com/cocktail.jpg";

    await database.db.delete(cocktails);
    await database.db.insert(cocktails).values([
      { slug: "whiskey-smash", name: "Whiskey Smash", imageUrl },
      { slug: "gin-tonic", name: "Gin Tonic", imageUrl },
      { slug: "basil-smash", name: "Basil Smash", imageUrl },
      { slug: "peach-smash", name: "Peach Smash", imageUrl },
    ]);

    await request(app.getHttpServer())
      .get("/cocktails")
      .query({ q: "smash", size: 2 })
      .expect(200)
      .expect((response) => {
        expect(response.body).toMatchObject({
          items: [{ slug: "basil-smash" }, { slug: "peach-smash" }],
          page: 1,
          size: 2,
          totalItems: 3,
        });
      });

    await request(app.getHttpServer())
      .get("/cocktails")
      .query({ q: "smash", page: 2, size: 2 })
      .expect(200)
      .expect({
        items: [
          {
            slug: "whiskey-smash",
            name: "Whiskey Smash",
            imageUrl,
            glass: null,
            method: null,
            tags: [],
            ingredients: [],
          },
        ],
        page: 2,
        size: 2,
        totalItems: 3,
      });

    await request(app.getHttpServer())
      .get("/cocktails")
      .query({ q: "smash", page: 3, size: 2 })
      .expect(200)
      .expect({ items: [], page: 3, size: 2, totalItems: 3 });
  });

  it("returns all search matches without a size and restores the catalog when the search is cleared", async () => {
    const database = app.get(DatabaseService);
    const imageUrl = "https://example.com/cocktail.jpg";

    await database.db.delete(cocktails);
    await database.db.insert(cocktails).values([
      { slug: "whiskey-smash", name: "Whiskey Smash", imageUrl },
      { slug: "gin-tonic", name: "Gin Tonic", imageUrl },
      { slug: "basil-smash", name: "Basil Smash", imageUrl },
    ]);

    await request(app.getHttpServer())
      .get("/cocktails")
      .query({ q: "smash" })
      .expect(200)
      .expect((response) => {
        expect(response.body).toMatchObject({
          items: [{ slug: "basil-smash" }, { slug: "whiskey-smash" }],
          page: 1,
          size: 2,
          totalItems: 2,
        });
      });

    await request(app.getHttpServer())
      .get("/cocktails")
      .query({ q: "" })
      .expect(200)
      .expect((response) => {
        expect(response.body).toMatchObject({
          items: [
            { slug: "basil-smash" },
            { slug: "gin-tonic" },
            { slug: "whiskey-smash" },
          ],
          page: 1,
          size: 3,
          totalItems: 3,
        });
      });

    await request(app.getHttpServer())
      .get("/cocktails")
      .query({ q: "no match" })
      .expect(200)
      .expect({ items: [], page: 1, size: 0, totalItems: 0 });
  });

  it("searches for SQL pattern characters literally", async () => {
    const database = app.get(DatabaseService);
    const imageUrl = "https://example.com/cocktail.jpg";

    await database.db.delete(cocktails);
    await database.db.insert(cocktails).values([
      { slug: "percent", name: "50% Spritz", imageUrl },
      { slug: "plain-percent", name: "500 Spritz", imageUrl },
      { slug: "underscore", name: "Gin_Tonic", imageUrl },
      { slug: "plain-underscore", name: "Gin Tonic", imageUrl },
      { slug: "backslash", name: "Club\\Collins", imageUrl },
      { slug: "plain-backslash", name: "ClubCollins", imageUrl },
    ]);

    for (const [q, slug] of [
      ["50%", "percent"],
      ["Gin_", "underscore"],
      ["Club\\Collins", "backslash"],
    ]) {
      await request(app.getHttpServer())
        .get("/cocktails")
        .query({ q })
        .expect(200)
        .expect((response) => {
          expect(response.body, `Search for ${q}`).toMatchObject({
            items: [{ slug }],
            page: 1,
            size: 1,
            totalItems: 1,
          });
        });
    }
  });

  describe.each(["page", "size"])("%s validation", (parameter) => {
    it.each(["", "0", "-1", "1.5", "invalid"])("rejects %j", async (value) => {
      await request(app.getHttpServer())
        .get("/cocktails")
        .query({ [parameter]: value })
        .expect(400);
    });
  });

  it("returns 503 when the database connection fails", async () => {
    const repository = app.get(CocktailsRepository);
    const connectionError = Object.assign(new Error("Connection refused"), {
      code: "ECONNREFUSED",
    });

    vi.spyOn(repository, "findAll").mockImplementation(() => {
      throw connectionError;
    });

    await request(app.getHttpServer()).get("/cocktails").expect(503).expect({
      statusCode: 503,
      message: "Database unavailable",
    });
  });

  it("returns 503 when Drizzle wraps a connection error", async () => {
    const repository = app.get(CocktailsRepository);
    const connectionError = Object.assign(new Error("Connection refused"), {
      code: "ECONNREFUSED",
    });

    vi.spyOn(repository, "findAll").mockImplementation(() => {
      throw new Error("Failed query", { cause: connectionError });
    });

    await request(app.getHttpServer()).get("/cocktails").expect(503).expect({
      statusCode: 503,
      message: "Database unavailable",
    });
  });

  it("returns 503 when the database connection is reset", async () => {
    const repository = app.get(CocktailsRepository);
    const connectionError = Object.assign(new Error("Connection reset"), {
      code: "ECONNRESET",
    });

    vi.spyOn(repository, "findAll").mockImplementation(() => {
      throw new Error("Failed query", { cause: connectionError });
    });

    await request(app.getHttpServer()).get("/cocktails").expect(503).expect({
      statusCode: 503,
      message: "Database unavailable",
    });
  });

  it("returns 500 for an unexpected error", async () => {
    const repository = app.get(CocktailsRepository);

    vi.spyOn(repository, "findAll").mockImplementation(() => {
      throw new Error("Unexpected error");
    });

    await request(app.getHttpServer()).get("/cocktails").expect(500).expect({
      statusCode: 500,
      message: "Internal server error",
    });
  });

  afterEach(async () => {
    await app.close();
  });
});

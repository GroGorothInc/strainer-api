import { createServer, createConnection, Socket } from "node:net";
import { INestApplication } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { App } from "supertest/types";
import { AppModule } from "../src/app.module";

it("returns 503 when the database becomes unreachable after startup", async () => {
  const databaseUrl = new URL(process.env.TEST_DATABASE_URL!);
  const upstreamHost = databaseUrl.hostname;
  const upstreamPort = Number(databaseUrl.port || 5432);
  const sockets = new Set<Socket>();
  const proxy = createServer((client) => {
    const upstream = createConnection({
      host: upstreamHost,
      port: upstreamPort,
    });
    sockets.add(client);
    sockets.add(upstream);
    client.on("error", () => {});
    upstream.on("error", () => {});
    client.on("close", () => sockets.delete(client));
    upstream.on("close", () => sockets.delete(upstream));
    client.pipe(upstream).pipe(client);
  });

  await new Promise<void>((resolve) => proxy.listen(0, "127.0.0.1", resolve));
  const address = proxy.address();
  if (!address || typeof address === "string")
    throw new Error("Proxy failed to start");
  databaseUrl.hostname = "127.0.0.1";
  databaseUrl.port = String(address.port);

  const moduleFixture = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(ConfigService)
    .useValue({ getOrThrow: () => databaseUrl.toString() })
    .compile();
  const app = moduleFixture.createNestApplication<INestApplication<App>>();

  try {
    await app.init();
    const closed = new Promise<void>((resolve, reject) =>
      proxy.close((error) => (error ? reject(error) : resolve())),
    );
    sockets.forEach((socket) => socket.destroy());
    await closed;
    await request(app.getHttpServer()).get("/cocktails").expect(503).expect({
      statusCode: 503,
      message: "Database unavailable",
    });
  } finally {
    sockets.forEach((socket) => socket.destroy());
    if (proxy.listening)
      await new Promise<void>((resolve) => proxy.close(() => resolve()));
    await app.close();
  }
});

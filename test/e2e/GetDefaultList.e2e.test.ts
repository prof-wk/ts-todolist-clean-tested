import request from "supertest";
import {describe, expect, test, beforeAll, afterAll, vi} from "vitest";
import {Express} from "express";
import {
  startMongoDbMemoryServer,
  stopMongoDbMemoryServer,
} from "../../src/infrastructure/mongoose/mongodb-memory-server";
import {initializeApp} from "../../src/infrastructure/express";

describe("GetDefaultList e2e", () => {
  let app: Express;

  beforeAll(async () => {
    await startMongoDbMemoryServer();
    app = initializeApp();
  }, 30000);

  afterAll(async () => await stopMongoDbMemoryServer(), 30000);

  test("GET /default should return html page with 200 status", async () => {
    const res = await request(app)
      .get("/default")
      .send();

    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toMatch(/text\/html/i);
    expect(res.text).toMatch(/default List/);
  });
});

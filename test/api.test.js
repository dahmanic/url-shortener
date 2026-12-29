import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { after, before } from "node:test";
import request from "supertest";
import { createApp } from "../src/app.js";
import { closeDatabase, createDatabase } from "../src/database/database.js";

let db;
let app;
let databasePath;

before(async () => {
  databasePath = path.join(os.tmpdir(), `url-shortener-${process.pid}.db`);
  fs.rmSync(databasePath, { force: true });
  db = await createDatabase(databasePath);
  app = createApp(db, "http://localhost:3000");
});

after(async () => {
  await closeDatabase(db);
  fs.rmSync(databasePath, { force: true });
});

test("POST /api/shorten creates a short URL", async () => {
  const response = await request(app)
    .post("/api/shorten")
    .send({ url: "https://example.com/learning/backend" });

  assert.equal(response.status, 201);
  assert.equal(response.body.originalUrl, "https://example.com/learning/backend");
  assert.match(response.body.shortCode, /^[A-Za-z0-9]{6}$/);
  assert.equal(response.body.shortUrl, `http://localhost:3000/${response.body.shortCode}`);
});

test("POST /api/shorten rejects invalid URLs", async () => {
  const response = await request(app)
    .post("/api/shorten")
    .send({ url: "ftp://example.com/file" });

  assert.equal(response.status, 400);
  assert.equal(response.body.error.status, 400);
  assert.equal(typeof response.body.error.message, "string");
});

test("GET /:code redirects and increments the click count", async () => {
  const created = await request(app)
    .post("/api/shorten")
    .send({ url: "https://example.org/page" });

  const response = await request(app).get(`/${created.body.shortCode}`).redirects(0);

  assert.equal(response.status, 302);
  assert.equal(response.headers.location, "https://example.org/page");

  const row = db
    .prepare("SELECT click_count FROM urls WHERE short_code = ?")
    .get(created.body.shortCode);

  assert.equal(row.click_count, 1);
});

test("GET /:code returns consistent JSON 404", async () => {
  const response = await request(app).get("/missing");

  assert.equal(response.status, 404);
  assert.deepEqual(response.body, {
    error: {
      status: 404,
      message: "Short URL not found",
    },
  });
});

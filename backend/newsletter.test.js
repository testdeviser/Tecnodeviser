import assert from "node:assert/strict";
import test from "node:test";
import { createNewsletterHandler } from "./newsletter.js";

const response = () => ({
  statusCode: 200,
  body: null,
  status(code) { this.statusCode = code; return this; },
  json(body) { this.body = body; return this; },
});

test("rejects invalid or missing emails without writing to the database", async () => {
  const handler = createNewsletterHandler({ execute: () => assert.fail("Unexpected database write") });
  for (const body of [undefined, null, {}, { email: 12 }, { email: "" }, { email: "invalid" }, { email: "a@b@c.com" }, { email: "a b@example.com" }, { email: "a".repeat(250) + "@example.com" }]) {
    const res = response();
    await handler({ body }, res);
    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);
  }
});

test("normalises email and inserts with a parameterised query", async () => {
  let write;
  const handler = createNewsletterHandler({ execute: async (...args) => { write = args; } });
  const res = response();
  await handler({ body: { email: "  Person@Example.COM  " } }, res);
  assert.deepEqual(write, ["INSERT INTO newsletter_subscribers (email) VALUES (?)", ["person@example.com"]]);
  assert.equal(res.statusCode, 201);
  assert.equal(res.body.success, true);
});

test("repeat subscriptions return a friendly success without another row", async () => {
  const rows = new Set();
  const handler = createNewsletterHandler({
    execute: async (_sql, [email]) => {
      if (rows.has(email)) throw Object.assign(new Error("Duplicate"), { code: "ER_DUP_ENTRY" });
      rows.add(email);
    },
  });
  const first = response();
  const second = response();
  await handler({ body: { email: "Person@example.com" } }, first);
  await handler({ body: { email: " person@EXAMPLE.com " } }, second);
  assert.equal(first.statusCode, 201);
  assert.equal(second.statusCode, 200);
  assert.equal(second.body.success, true);
  assert.match(second.body.message, /already subscribed/i);
  assert.equal(rows.size, 1);
});

test("database failures return an error without claiming subscription success", async () => {
  const handler = createNewsletterHandler({
    execute: async () => { throw Object.assign(new Error("Database details"), { code: "ECONNREFUSED" }); },
  });
  const res = response();
  await handler({ body: { email: "person@example.com" } }, res);
  assert.equal(res.statusCode, 500);
  assert.equal(res.body.success, false);
  assert.doesNotMatch(res.body.message, /Database details|ECONNREFUSED/);
});

import assert from "node:assert/strict";
import { once } from "node:events";
import { env } from "node:process";
import { test } from "node:test";
import express from "express";
import { readConfig } from "../lib/config.js";
import { healthCheck } from "../lib/index.js";

test("configuration defaults and overrides", () => {
  assert.deepEqual(readConfig({}), {
    provider: "gemini",
    geminiModel: "gemini-1.5-flash",
    dailyQuota: 5,
  });
  assert.deepEqual(
    readConfig({ LLM_PROVIDER: " mock ", GEMINI_MODEL: "custom", DAILY_QUOTA: "0" }),
    { provider: "mock", geminiModel: "custom", dailyQuota: 0 },
  );
});

test("rejects invalid quotas", () => {
  for (const value of ["-1", "1.2", "10requests"]) {
    assert.throws(() => readConfig({ DAILY_QUOTA: value }), /DAILY_QUOTA/);
  }
});

test("GET /healthCheck reports the configured provider and a current timestamp", async (t) => {
  const previous = env.LLM_PROVIDER;
  env.LLM_PROVIDER = "mock";
  t.after(() => {
    if (previous === undefined) delete env.LLM_PROVIDER;
    else env.LLM_PROVIDER = previous;
  });

  const app = express();
  app.get("/healthCheck", healthCheck);
  const server = app.listen(0, "127.0.0.1");
  t.after(() => server.close());
  await once(server, "listening");

  const start = Date.now();
  const response = await globalThis.fetch(`http://127.0.0.1:${server.address().port}/healthCheck`);
  assert.equal(response.status, 200);
  const body = await response.json();
  const time = Date.parse(body.timestamp);
  assert.ok(time >= start && time <= Date.now());
  assert.deepEqual(body, { status: "ok", provider: "mock", timestamp: new Date(time).toISOString() });
});

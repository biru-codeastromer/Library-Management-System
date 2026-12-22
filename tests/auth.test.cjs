const { test } = require("node:test");
const assert = require("node:assert/strict");
const { authMiddleware } = require("../dist/middlewares/auth.middleware");

test("protected routes require a configured, matching API key", (t) => {
  const original = process.env.API_KEY;
  t.after(() => {
    if (original === undefined) delete process.env.API_KEY;
    else process.env.API_KEY = original;
  });

  for (const [configured, supplied, allowed] of [
    [undefined, undefined, false],
    ["", "", false],
    ["   ", "   ", false],
    ["example", undefined, false],
    ["example", "wrong", false],
    ["example", "example", true],
  ]) {
    if (configured === undefined) delete process.env.API_KEY;
    else process.env.API_KEY = configured;
    const results = [];
    authMiddleware({ headers: { "x-api-key": supplied } }, {}, (err) => results.push(err?.status));
    assert.deepEqual(results, [allowed ? undefined : 401]);
  }
});

import assert from "node:assert/strict";
import test from "node:test";
import { getWelcomeMessage } from "./message.js";

test("getWelcomeMessage returns expected text", () => {
  assert.equal(getWelcomeMessage(), "Hello from backend. CI/CD is active.");
});

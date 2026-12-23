import test from "node:test";
import assert from "node:assert/strict";
import { sum } from "../sum.js";

test("adds two numbers", () => {
  assert.equal(sum(2, 3), 5);
});

test("refuses things that aren't numbers", () => {
  assert.throws(() => sum("a", 1), TypeError);
});

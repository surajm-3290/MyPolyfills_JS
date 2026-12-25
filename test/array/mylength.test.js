import test from "node:test";
import assert from "node:assert/strict";
import "../../src/array/mylength.js";

test("Array.prototype.myLength", () => {
  assert.equal([1, 2, 3].myLength(), 3);
  assert.equal([].myLength(), 0);
});
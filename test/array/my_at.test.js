import test from "node:test";
import assert from "node:assert/strict";
import "../../src/array/my_at.js";

test("Array.prototype.myAt", () => {
  const arr = [10, 20, 30, 40];
  assert.equal(arr.myAt(0), 10);
  assert.equal(arr.myAt(-1), 40);
  assert.equal(arr.myAt(10), undefined);
  assert.equal(arr.myAt(-10), undefined);
});
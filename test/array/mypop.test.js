import test from "node:test";
import assert from "node:assert/strict";
import "../../src/array/mypop.js";

test("Array.prototype.myPop", () => {
  const arr = [1, 2, 3];
  assert.equal(arr.myPop(), 3);
  assert.deepEqual(arr, [1, 2]);
  assert.equal([].myPop(), undefined);
});
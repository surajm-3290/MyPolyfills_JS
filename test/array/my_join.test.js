import test from "node:test";
import assert from "node:assert/strict";
import "../../src/array/my_join.js";

test("Array.prototype.myJoin", () => {
  assert.equal(["a", "b", "c"].myJoin(), "a,b,c");
  assert.equal(["a", "b", "c"].myJoin("-"), "a-b-c");
  assert.equal([].myJoin("-"), "");
});
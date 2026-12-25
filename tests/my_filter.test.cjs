const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const context = vm.createContext({});
const source = fs.readFileSync(path.join(__dirname, '../my_filter.js'), 'utf8');
vm.runInContext(source, context);
const method = vm.runInContext('Array.prototype.myFilter', context);

test('does not overwrite an existing method or create an enumerable property', () => {
  const original = method;
  vm.runInContext(source, context);
  assert.equal(vm.runInContext('Array.prototype.myFilter', context), original);
  assert.equal(vm.runInContext("Object.getOwnPropertyDescriptor(Array.prototype, 'myFilter').enumerable", context), false);
});
test('rejects null receivers and invalid callbacks', () => {
  assert.throws(() => method.call(null, () => 1), {name:'TypeError'});
  assert.throws(() => method.call([1], null), {name:'TypeError'});
});

test('filters densely and forwards callback arguments and thisArg', () => {
  const source = [1, 4, 8];
  const visits = [];
  const result = method.call(source, function(value, index, receiver) {
    visits.push([index, receiver === source]); return value > this.min;
  }, {min:3});
  assert.deepEqual(Array.from(result), [4, 8]);
  assert.deepEqual(source, [1, 4, 8]);
  assert.deepEqual(visits, [[0,true],[1,true],[2,true]]);
});
test('skips holes and does not visit appended entries', () => {
  const source = [1, , 3];
  const result = method.call(source, (value, index) => { if(index === 0) source.push(9); return true; });
  assert.deepEqual(Array.from(result), [1, 3]);
});
test('supports array-like receivers and empty results', () => {
  assert.deepEqual(Array.from(method.call({0:2,1:5,length:2}, value=>value>3)), [5]);
  assert.deepEqual(Array.from(method.call([], Boolean)), []);
});
test('uses the selected value from before the predicate mutates the receiver', () => {
  const source = [3];
  const result = method.call(source, (value, index, receiver) => { receiver[index] = 99; return true; });
  assert.deepEqual(Array.from(result), [3]);
});

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const context = vm.createContext({});
const source = fs.readFileSync(path.join(__dirname, '../my_map.js'), 'utf8');
vm.runInContext(source, context);
const method = vm.runInContext('Array.prototype.myMap', context);

test('does not overwrite an existing method or create an enumerable property', () => {
  const original = method;
  vm.runInContext(source, context);
  assert.equal(vm.runInContext('Array.prototype.myMap', context), original);
  assert.equal(vm.runInContext("Object.getOwnPropertyDescriptor(Array.prototype, 'myMap').enumerable", context), false);
});
test('rejects null receivers and invalid callbacks', () => {
  assert.throws(() => method.call(null, () => 1), {name:'TypeError'});
  assert.throws(() => method.call([1], null), {name:'TypeError'});
});

test('maps without mutating and forwards callback arguments and thisArg', () => {
  const source = [2, 4];
  const visits = [];
  const result = method.call(source, function(value, index, receiver) {
    visits.push([value, index, receiver === source, this.factor]);
    return value * this.factor;
  }, {factor:3});
  assert.deepEqual(Array.from(result), [6, 12]);
  assert.deepEqual(source, [2, 4]);
  assert.deepEqual(visits, [[2,0,true,3],[4,1,true,3]]);
});
test('preserves sparse positions and captures initial length', () => {
  const source = [1, , 3];
  const result = method.call(source, (value, index) => { if(index === 0) source.push(4); return value * 2; });
  assert.equal(result.length, 3);
  assert.equal(1 in result, false);
  assert.equal(result[0], 2);
  assert.equal(result[2], 6);
});
test('supports array-like receivers and empty arrays', () => {
  assert.deepEqual(Array.from(method.call({0:'a',length:1}, value=>value+'!')), ['a!']);
  assert.equal(method.call([], value=>value).length, 0);
});

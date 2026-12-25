const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const context = vm.createContext({});
const source = fs.readFileSync(path.join(__dirname, '../my_reduce.js'), 'utf8');
vm.runInContext(source, context);
const method = vm.runInContext('Array.prototype.myReduce', context);

test('does not overwrite an existing method or create an enumerable property', () => {
  const original = method;
  vm.runInContext(source, context);
  assert.equal(vm.runInContext('Array.prototype.myReduce', context), original);
  assert.equal(vm.runInContext("Object.getOwnPropertyDescriptor(Array.prototype, 'myReduce').enumerable", context), false);
});
test('rejects null receivers and invalid callbacks', () => {
  assert.throws(() => method.call(null, () => 1), {name:'TypeError'});
  assert.throws(() => method.call([1], null), {name:'TypeError'});
});

test('reduces with and without an initial value', () => {
  assert.equal(method.call([1,2,3], (sum,value)=>sum+value, 0), 6);
  assert.equal(method.call([2,3,4], (product,value)=>product*value), 24);
});
test('distinguishes an omitted initial value from explicit undefined', () => {
  assert.throws(()=>method.call([], value=>value), {name:'TypeError'});
  assert.throws(()=>method.call(new Array(3), value=>value), {name:'TypeError'});
  assert.equal(method.call([], value=>value, undefined), undefined);
});
test('skips sparse entries and forwards the index and original receiver', () => {
  const source = [,2,,4];
  const visits = [];
  const result = method.call(source, (acc,value,index,receiver)=>{ visits.push([index,receiver===source]); return acc+value; });
  assert.equal(result, 6);
  assert.deepEqual(visits, [[3,true]]);
});
test('captures initial length and supports array-like receivers', () => {
  const source = [1,2];
  assert.equal(method.call(source, (sum,value,index)=>{ if(index===0) source.push(10); return sum+value; },0),3);
  assert.equal(method.call({0:2,1:3,length:2},(sum,value)=>sum+value,0),5);
});

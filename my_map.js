// A dependency-free, learning-oriented Array.prototype.map polyfill.
if (!Array.prototype.myMap) {
  Object.defineProperty(Array.prototype, 'myMap', {
    configurable: true,
    writable: true,
    value: function (callback, thisArg) {
      'use strict';
    if (this === null || this === undefined) throw new TypeError('Array receiver is null or undefined');
    const receiver = Object(this);
    const numericLength = Number(receiver.length);
    const length = Number.isNaN(numericLength) || numericLength <= 0 ? 0
      : Math.min(Math.floor(numericLength), Number.MAX_SAFE_INTEGER);
    if (typeof callback !== 'function') throw new TypeError('callback must be a function');
    const result = new Array(length);
    for (let index = 0; index < length; index++) {
      if (index in receiver) result[index] = callback.call(thisArg, receiver[index], index, receiver);
    }
    return result;
    }
  });
}

// [1, 2, 3].myMap(value => value * 2); // [2, 4, 6]
// [2, 4].myMap(function (value) { return value * this.factor; }, { factor: 3 }); // [6, 12]
// [1, , 3].myMap(value => value + 1); // [2, <hole>, 4]

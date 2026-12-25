// A dependency-free, learning-oriented Array.prototype.filter polyfill.
if (!Array.prototype.myFilter) {
  Object.defineProperty(Array.prototype, 'myFilter', {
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
    const result = [];
    for (let index = 0; index < length; index++) {
      if (index in receiver) {
        const value = receiver[index];
        if (callback.call(thisArg, value, index, receiver)) result.push(value);
      }
    }
    return result;
    }
  });
}

// [1, 2, 3, 4].myFilter(value => value % 2 === 0); // [2, 4]
// [2, 5, 8].myFilter(function (value) { return value > this.min; }, { min: 4 }); // [5, 8]
// [0, , 3].myFilter(Boolean); // [3]

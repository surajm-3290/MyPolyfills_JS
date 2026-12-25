// A dependency-free, learning-oriented Array.prototype.reduce polyfill.
if (!Array.prototype.myReduce) {
  Object.defineProperty(Array.prototype, 'myReduce', {
    configurable: true,
    writable: true,
    value: function (callback, initialValue) {
      'use strict';
    if (this === null || this === undefined) throw new TypeError('Array receiver is null or undefined');
    const receiver = Object(this);
    const numericLength = Number(receiver.length);
    const length = Number.isNaN(numericLength) || numericLength <= 0 ? 0
      : Math.min(Math.floor(numericLength), Number.MAX_SAFE_INTEGER);
    if (typeof callback !== 'function') throw new TypeError('callback must be a function');
    let index = 0;
    let accumulator;
    if (arguments.length > 1) accumulator = initialValue;
    else {
      while (index < length && !(index in receiver)) index++;
      if (index === length) throw new TypeError('Reduce of empty array with no initial value');
      accumulator = receiver[index++];
    }
    for (; index < length; index++) {
      if (index in receiver) accumulator = callback(accumulator, receiver[index], index, receiver);
    }
    return accumulator;
    }
  });
}

// [1, 2, 3].myReduce((sum, value) => sum + value, 0); // 6
// [2, 3, 4].myReduce((product, value) => product * value); // 24
// [].myReduce((sum, value) => sum + value, 10); // 10

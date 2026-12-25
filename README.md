# MyPolyfills_JS

Lightweight, from-scratch JavaScript polyfills built for two purposes:
1. **Practical use** — drop-in implementations of standard JavaScript methods.
2. **Learning JavaScript internals** — clean, readable code so anyone can understand how built-in JS features actually work under the hood (prototypes, `this` binding, loops, type conversion, closures, and edge cases).

---

## Currently Included Polyfills

### Array Methods
- `Array.prototype.at` — [`my_at.js`](./my_at.js)
- `Array.prototype.join` — [`my_join.js`](./my_join.js)
- `Array.prototype.length` (custom prototype method) — [`mylength.js`](./mylength.js)
- `Array.prototype.pop` — [`mypop.js`](./mypop.js)
- `Array.prototype.toString` — [`mytoString.js`](./mytoString.js)

---

## Roadmap (Coming Soon)

The goal of this repository is to eventually cover polyfills for **all core JavaScript data types and built-in methods**:

- **Array Methods:** `map`, `filter`, `reduce`, `forEach`, `push`, `shift`, `unshift`, `slice`, `splice`, `flat`, `flatMap`, `find`, `includes`, `some`, `every`, `sort`
- **String Methods:** `split`, `slice`, `trim`, `replace`, `replaceAll`, `includes`, `startsWith`, `endsWith`, `padStart`, `padEnd`, `repeat`
- **Object Methods:** `Object.keys`, `Object.values`, `Object.entries`, `Object.assign`, `Object.create`, `Object.freeze`, `Object.is`, `deepClone`
- **Function Methods:** `call`, `apply`, `bind`
- **Promises & Async:** `Promise`, `Promise.all`, `Promise.allSettled`, `Promise.race`, `Promise.any`
- **Other Data Types & Utilities:** `Number`, `Math`, `Map`, `Set`, `JSON.stringify` / `JSON.parse`, `debounce`, `throttle`, `memoize`

---

## How to Use

### Option 1: Clone the repository
```bash
git clone [https://github.com/surajm-3290/MyPolyfills_JS.git](https://github.com/surajm-3290/MyPolyfills_JS.git)
cd MyPolyfills_JS
```

### Option 2: Copy or import a single polyfill
Copy any `.js` file directly into your project or import it:

```js
import "./my_at.js";
```

---

## Code Example: `Array.prototype.at`

Here is a simple example of how `.at()` handles both positive and negative indices internally:

```js
if (!Array.prototype.myAt) {
  Array.prototype.myAt = function (index) {
    let idx = Math.trunc(index) || 0;
    if (idx < 0) idx += this.length;
    if (idx < 0 || idx >= this.length) return undefined;
    return this[idx];
  };
}

const arr = [10, 20, 30, 40];
console.log(arr.myAt(1));  // 20
console.log(arr.myAt(-1)); // 40
```

---

## Why Read This Repo?

Most developers use built-in methods every day without seeing what happens behind the scenes. Reading and implementing polyfills helps you understand:
- How `this` context and prototypes work in JavaScript
- How edge cases (negative indices, empty arrays, `null`/`undefined`) are handled
- How core data types behave internally according to the ECMAScript spec

---

## Contributing

Contributions are welcome! Pick any method from the **Roadmap** above (or suggest a new one):
1. Fork the repository.
2. Create a new branch (`git checkout -b add-polyfill-name`).
3. Add your polyfill file with clean, readable code and a short usage example.
4. Open a Pull Request.

---

## License

This project is licensed under the [MIT License](./LICENSE).

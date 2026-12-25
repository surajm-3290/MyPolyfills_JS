# MyPolyfills_JS

Lightweight, from-scratch JavaScript polyfills built for two purposes:
1. **Practical use** — drop-in implementations of standard JavaScript methods.
2. **Learning JavaScript internals** — clean, readable code so anyone can understand how built-in JS features actually work under the hood (prototypes, `this` binding, closures, async resolution, and edge cases).

---

## Included Polyfills

> Update this list to match the files in your repository.

### Array Methods
- `Array.prototype.map`
- `Array.prototype.filter`
- `Array.prototype.reduce`
- `Array.prototype.forEach`
- `Array.prototype.flat`

### Function Methods
- `Function.prototype.call`
- `Function.prototype.apply`
- `Function.prototype.bind`

### Promises & Utilities
- `Promise.all`
- `Promise.race`
- `debounce` / `throttle`

---

## How to Use

### Option 1: Clone the repository
```bash
git clone [https://github.com/surajm-3290/MyPolyfills_JS.git](https://github.com/surajm-3290/MyPolyfills_JS.git)
cd MyPolyfills_JS

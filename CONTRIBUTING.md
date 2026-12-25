# Contributing to MyPolyfills_JS

Thanks for your interest in contributing! This repository is built to provide clean, readable JavaScript polyfills that help developers understand how built-in JS methods work internally.

## How to Contribute

1. **Pick an issue:** Check the [Issues](https://github.com/surajm-3290/MyPolyfills_JS/issues) tab for open tasks labeled `good first issue` or `help wanted`, or pick a method from the README roadmap.
2. **Comment first:** Leave a short comment on the issue so others know you are working on it.
3. **Fork & clone the repo:**
   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/MyPolyfills_JS.git
   cd MyPolyfills_JS
   ```
4. **Create a new branch:**
   ```bash
   git checkout -b add-polyfill-name
   ```
5. **Write your polyfill:**
   - Keep the code clean, readable, and dependency-free (vanilla JS).
   - Handle common edge cases (empty arrays, invalid callbacks, negative indices, etc.).
   - Include a short usage example in comments at the bottom of the file.
6. **Open a Pull Request:**
   - Describe what method you implemented and how you tested it.
   - Link the issue in your PR description (e.g., `Closes #1`).

## Code Guidelines

- Use a clear filename matching the repo style (e.g., `my_map.js`, `my_filter.js`).
- Guard against overwriting an existing method (`if (!Array.prototype.myMap) { ... }`).
- Avoid using the built-in method you are trying to polyfill inside its own implementation.

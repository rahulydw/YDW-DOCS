---
title: JavaScript Advanced Concepts
---
# JavaScript Advanced Concepts

## Overview
JavaScript ke advanced concepts code ko powerful, efficient, aur modern banate hain.  
Ye notes **Closures, Debouncing & Throttling, Event Loop, Garbage Collection, Generators & Iterators, Symbols, Set, Map, WeakSet, WeakMap** cover karte hain.  

Goal: Full understanding taaki complex apps (React, Node) aur performance optimization me mastery ho.  

---

## 1. Closures
### Theory
Closure ek function hai jo apne **outer scope** ke variables ko access karta hai, even agar outer function return ho jaye.  

```javascript
function outer() {
  let count = 0;
  return function inner() {
    count++;
    return count;
  };
}
const counter = outer();
console.log(counter()); // 1
console.log(counter()); // 2
````

### How Works

* Inner function outer vars ka reference rakhta.
* Scope chain: inner → outer → global.
* Memory mein outer vars survive jab tak closure alive.

### Real-World Usage

* **Private Data / Modules**:

```javascript
const module = (() => {
  let secret = "hidden";
  return { get: () => secret };
})();
console.log(module.get()); // "hidden"
```

* **Event Handlers**:

```javascript
function setupButton(id) {
  let clicks = 0;
  document.getElementById(id).addEventListener("click", () => {
    clicks++;
    console.log(`Clicked ${clicks} times`);
  });
}
```

* React hooks, Currying, Partial Application.

### Advantages

* Data encapsulation, no global pollution.
* State maintain without classes.
* Functional programming enable.

### Disadvantages

* Memory leaks agar closure long-lived.
* Debugging nested scopes complex.

### Tips & Tricks

* Use IIFE for module pattern.
* Cleanup: set refs null.
* WeakMap for private data without leaks.

### Pitfalls

* Loop closure trap: `var` vs `let`.
* Memory heavy if many closures.

---

## 2. Debouncing & Throttling

### Theory

Performance optimization: Limit function calls for frequent events.

#### Debounce

```javascript
function debounce(fn, delay) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}
const log = debounce(() => console.log("Search"), 500);
window.addEventListener("input", log);
```

* Use: Search input, API call reduction.

#### Throttle

```javascript
function throttle(fn, limit) {
  let wait = false;
  return (...args) => {
    if (!wait) {
      fn(...args);
      wait = true;
      setTimeout(() => (wait = false), limit);
    }
  };
}
const logScroll = throttle(() => console.log("Scrolling"), 1000);
window.addEventListener("scroll", logScroll);
```

* Use: Scroll, mouse move, resize.

### Advantages

* Performance boost, smooth UI.

### Disadvantages

* Delayed execution can affect UX.

### Tips & Tricks

* Leading/Trailing options in debounce.
* Combine debounce + throttle if needed.

### Pitfalls

* Wrong delay, forget cleanup.

---

## 3. Event Loop (Deep Dive)

### Theory

JS single-threaded, async via event loop.

```javascript
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
// Output: 1,4,3,2
```

### How Works

* **Call Stack**: LIFO sync code.
* **Web APIs**: Async tasks (setTimeout, fetch).
* **Queues**: Microtasks (Promises), Macrotasks (setTimeout, events).
* Event Loop: Stack empty → microtasks → one macrotask → render.

### Real-World Usage

* Async code scheduling, React useEffect, Node I/O.

### Advantages

* Non-blocking, predictable async order.

### Disadvantages

* Starvation if infinite microtasks.

### Tips

* `queueMicrotask(() => ...)`
* `requestAnimationFrame` for render sync.

### Pitfalls

* setTimeout(0) not immediate.
* Microtask flood blocks UI.

---

## 4. Garbage Collection

### Theory

Automatic memory management.

```javascript
function fn() {
  let obj = { x: 1 };
  return () => obj;
}
const closure = fn(); // obj not GC'd
```

### How Works

* Stack: primitives, function calls auto-free.
* Heap: objects, arrays, functions references tracked.
* Algorithm: Mark-and-sweep.

### Tips

* Clear timers/listeners.
* Use WeakMap/WeakSet for GC-friendly data.
* Nullify refs.

### Pitfalls

* Global vars never GC'd.
* Closures keep vars alive unnecessarily.

---

## 5. Generators & Iterators

### Iterator

```javascript
const iter = {
  [Symbol.iterator]() {
    let i = 0;
    return {
      next() { return i<3 ? {value: i++, done:false} : {done:true}; }
    };
  }
};
for (let val of iter) console.log(val); // 0,1,2
```

### Generator

```javascript
function* generator() {
  yield 1; yield 2; yield 3;
}
const gen = generator();
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
```

### Real-World Usage

* Lazy evaluation, async iteration, Redux-Saga.

### Tips

* `yield*` for delegation.
* Use with paginated APIs or infinite scroll.

### Pitfalls

* Forget `done:true` → infinite loop.
* Async generators need `await`.

---

## 6. Symbols

```javascript
const sym = Symbol("description");
const obj = { [sym]: "value" };
console.log(obj[sym]); // "value"
```

### Real-World Usage

* Unique keys, hidden properties, custom coercion (`Symbol.toPrimitive`).
* Development: libraries, meta-programming.

### Tips

* `Symbol.for` for shared symbols.
* `Object.getOwnPropertySymbols(obj)` to get symbols.

### Pitfalls

* JSON.stringify skips symbols.

---

## 7. Set, Map, WeakSet, WeakMap

### Set

```javascript
const set = new Set([1,2,2,3]);
set.add(4);
console.log([...set]); // [1,2,3,4]
```

### Map

```javascript
const map = new Map([[1,"one"],["key","value"]]);
map.set({}, "obj");
console.log(map.get(1)); // "one"
```

### WeakSet

```javascript
const ws = new WeakSet();
const obj = {};
ws.add(obj);
console.log(ws.has(obj)); // true
```

### WeakMap

```javascript
const wm = new WeakMap();
const key = {};
wm.set(key, "value");
console.log(wm.get(key)); // "value"
```

### Real-World Usage

* Set: deduplication
* Map: caching, metadata
* WeakSet/WeakMap: private, GC-friendly

### Tips

* Convert Map → obj: `Object.fromEntries(map)`
* WeakMap for private fields.

### Pitfalls

* WeakMap keys must be objects.
* Set/Map JSON.stringify nahi hota.

---

## Best Practices & Tips

* Cleanup closures: Nullify refs
* Debounce/throttle libraries (Lodash)
* Event loop understanding for async debugging
* WeakMap/WeakSet for GC-friendly apps
* Generators for streams/lazy data
* Symbols for unique keys

### Pitfalls

* Closure leaks, debounce delay too long
* Microtask starvation
* GC assumptions wrong
* Symbols debug tough

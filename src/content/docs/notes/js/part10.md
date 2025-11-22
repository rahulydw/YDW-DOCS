---
title: JavaScript Asynchronous Programming
---

# JavaScript Asynchronous Programming

## Overview
JS single-threaded hai, but async operations non-blocking hote: API calls, file read, timers.  
Web APIs (browser) / libuv (Node) handle async, callback, promises, async/await main ways.  

- **Sync vs Async**: Sync top-bottom, async future complete.  
- **Event Loop & Queues**:  
  - **Call Stack**: Sync code  
  - **Microtasks**: Promises, async/await resume  
  - **Macrotasks**: setTimeout, I/O, UI  
- **Example**:

```js
console.log("1");
setTimeout(() => console.log("2"), 0);
console.log("3"); // Output: 1,3,2
````

---

## 1. Callbacks

```js
function fetchData(cb){
  setTimeout(() => cb(null, "data"), 1000);
}
fetchData((err, data) => {
  if(err) console.error(err);
  else console.log(data);
});
```

* **Advantages**: Simple
* **Disadvantages**: Callback hell, nested, hard errors
* **Tip**: Named callbacks, promisify for conversion

---

## 2. Promises

### Creation

```js
const myPromise = new Promise((res, rej) => {
  setTimeout(() => res("Done"), 1000);
});
```

* **States**: Pending, Fulfilled, Rejected
* **Executor runs sync**, resolve/reject enqueue microtask

### Then, Catch, Finally

```js
myPromise
  .then(val => console.log(val))
  .catch(err => console.error(err))
  .finally(() => console.log("Cleanup"));
```

* **Chaining**: return new promise each time
* **Throw in then** → reject next

### Static Methods

```js
Promise.resolve(10);
Promise.reject("Error");
Promise.all([p1, p2]).then(console.log);
Promise.allSettled([p1, p2]).then(console.log);
Promise.race([p1, p2]).then(console.log);
Promise.any([p1, p2]).then(console.log);
```

* **Tips**: Promise.race for timeout, flatten nested chains

---

## 3. Async/Await

```js
async function fetchAsync() {
  const data = await new Promise(res => setTimeout(() => res("Data"), 1000));
  return data;
}
fetchAsync().then(console.log);
```

* **Async fn returns promise**
* **Await pauses function**, microtask queue resume
* **Advantages**: Readable, try-catch easy
* **Tip**: Parallel await → Promise.all

---

## 4. Microtasks & Macrotasks

* **Microtasks**: High priority (Promises, async resume, queueMicrotask)
* **Macrotasks**: Low priority (setTimeout, setInterval, I/O, UI)

**Event Loop Flow**:

1. Call stack execute
2. Stack empty → microtasks run
3. One macrotask run
4. Render/update

```js
console.log("1");
setTimeout(() => console.log("2"),0); // Macro
Promise.resolve().then(() => console.log("3")); // Micro
console.log("4"); // Output: 1,4,3,2
```

* **Tip**: queueMicrotask(fn) for next microtask

---

## 5. Fetch API

```js
fetch("https://api.example.com/data")
  .then(res => { if(!res.ok) throw new Error("Fail"); return res.json(); })
  .then(data => console.log(data))
  .catch(err => console.error(err));
```

* **Options**: method, headers, body
* **AbortController**: cancel request
* **Async/await**:

```js
const res = await fetch(url);
const data = await res.json();
```

---

## 6. Error Handling in Async

* **Callbacks**: err-first, propagate nested
* **Promises**: catch chain, unhandledRejection global
* **Async/Await**: try-catch around await

```js
async function fn() {
  try { await p; }
  catch(e) { console.error(e); }
  finally { console.log("Cleanup"); }
}
```

* **Global Handling**:

  * Browser: `window.onunhandledrejection = e => console.error(e.reason);`
  * Node: `process.on("unhandledRejection", err => {});`

* **Best Practices**: catch, log, user-friendly, custom errors subclass

* **Pitfalls**: Sequential await loops (use Promise.all), race conditions, complex chains → source maps

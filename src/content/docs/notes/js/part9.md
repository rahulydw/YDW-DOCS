---
title: JavaScript Error Handling
---

# JavaScript Error Handling

## Overview
JS mein runtime errors aa sakte hain: syntax, undefined variable, API fail.  
Error handling se code crash nahi hota, user ko better experience, aur debug easy.  
Main tools: `try...catch...finally`, `throw`. Async: promises / async-await.

---

## 1. Try...Catch...Finally Block

```js
try {
  let x = y; // y undefined
} catch (err) {
  console.error("Error aaya:", err.message); // "y is not defined"
} finally {
  console.log("Cleanup done");
}
````

* **Nested Try-Catch**:

```js
try {
  try { throw new Error("Inner error"); }
  catch (e) { console.log("Inner catch"); throw e; }
} catch (e) { console.log("Outer catch"); }
```

* **Use**: External data, file/network operations, user input validation.
* **Avoid**: Simple code, async code direct.

---

## 2. Throw Statement

```js
function divide(a, b) {
  if(b === 0) throw new Error("Division by zero");
  return a / b;
}
try { divide(10,0); } 
catch(e) { console.error(e); } // Error: Division by zero
```

* Can throw anything, but Error subclass recommended.

---

## 3. Custom Errors

```js
class ValidationError extends Error {
  constructor(message, field){
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

try { throw new ValidationError("Invalid input", "email"); }
catch(e){
  if(e instanceof ValidationError){
    console.error(`${e.name}: ${e.message} in ${e.field}`);
  }
}
```

* **Why**: Specific handling, stack trace preserved.

---

## 4. Error Types Check

```js
try { null.toString(); }
catch(err){
  if(err instanceof TypeError) console.log("Type error");
  else if(err.name==="ReferenceError") console.log("Reference error");
}
console.log(err.stack); // Full call stack
```

* Built-in: Error, SyntaxError, ReferenceError, TypeError, RangeError, URIError, EvalError, AggregateError

---

## 5. Advanced Topics

### Async Error Handling

```js
async function fetchData(){
  try {
    let res = await fetch(url);
  } catch(err) {
    console.error("Fetch error:", err);
  }
}
```

* Promises: `.catch(err => {})`
* Async/Await: try-catch
* Finally: `promise.finally(() => cleanup);`

### Global Error Handling

```js
// Browser
window.onerror = (msg, url, line, col, err) => { console.log("Global error"); return true; };
// Node
process.on('uncaughtException', err => {});
process.on('unhandledRejection', err => {});
```

### EventEmitter Errors

```js
emitter.on('error', (err) => { console.error(err); });
```

---

## Best Practices

✅ Specific errors catch, generic catch last
✅ Log errors (console, Sentry)
✅ User-friendly messages
✅ Re-throw if cannot handle
✅ Avoid empty catch
✅ Custom errors for app logic
✅ Unit test errors

❌ Pitfalls:

* Ignoring errors hides bugs
* Throw string instead of Error loses stack
* Async try-catch miss
* Finally throwing overrides previous error

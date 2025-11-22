---
title: JavaScript Scope & Execution
---

# JavaScript Scope & Execution Notes (Hinglish Mein)

## Overview
JavaScript mein code kaise run hota hai, variables kahan access hote, aur async operations kaise handle hote – ye sab **scope aur execution** se related.  

- **Scope**: Variables ka accessibility decide karta.  
- **Execution Context**: Code ka running environment.  
- **Hoisting**: Declarations ko top pe move karta.  
- **Event Loop**: Async handle karta.  
- **Memory**: Stack aur Heap mein allocate.  

Practice aur debugging ke liye ye concepts master karna zaroori hai.

---

## 1. Scope
Scope decide karta hai ki variables/functions kahan se access ho sakte. JS mein **lexical scoping** hota.  

### a. Global Scope
```javascript
var globalVar = "global";
console.log(globalVar); // Kahin se bhi access
````

* **Use**: Constants (Math.PI), but avoid var.
* **Pitfalls**: Name conflicts, debug hard. Modern mein modules use karo.

### b. Function Scope

```javascript
function outer() {
  var local = "local";
  function inner() {
    console.log(local); // Access outer
  }
  inner();
}
outer();
console.log(local); // Error, not defined
```

* **Use**: Encapsulation, private vars.
* **Tips**: Var function-scoped, let/const block-scoped.

### c. Block Scope

```javascript
if (true) {
  let blockVar = "block";
  const blockConst = "const";
}
console.log(blockVar); // Error

for (let i=0; i<3; i++) {}
console.log(i); // Error
```

* **Use**: Loops, conditionals mein local vars.
* **Pitfalls**: Var ignore blocks, unexpected behavior.

---

## 2. Hoisting

Declarations top pe move hote hain, initialization nahi.

```javascript
console.log(hoistedVar); // undefined
var hoistedVar = "value";

hoistedFn(); // "Hello"
function hoistedFn() { console.log("Hello"); }

console.log(hoistedLet); // ReferenceError
let hoistedLet = "let";
```

* **Tips**: Function expressions nahi hoist:

```javascript
console.log(fn); // undefined
var fn = () => {};
```

* **Pitfalls**: Let/const TDZ errors, var undefined.

---

## 3. Execution Context

Code ka running environment: variables, this, scope chain.

```javascript
var a = 10;

function fn() {
  var b = 20;
  console.log(a + b); // 30
}

fn();
```

* **Includes**: Variable Object (VO), Scope Chain, this.
* **Tips**: Debug: console.log(this) & variables.
* **Pitfalls**: Nested functions → stack overflow.

---

## 4. Event Loop & Call Stack

JS single-threaded hai, async operations event loop se handle.

```javascript
console.log("Start"); // Stack
setTimeout(() => console.log("Timeout"), 0); // API -> Queue
Promise.resolve().then(() => console.log("Promise")); // Microtask
console.log("End"); 
// Output: Start, End, Promise, Timeout
```

* **Microtasks**: Promise.then, queueMicrotask
* **Macrotasks**: setTimeout, events
* **Tips**: Long sync tasks avoid karo (UI freeze)
* **Pitfalls**: setTimeout(0) immediate nahi, queue pe depend.

---

## 5. Memory Management (Stack vs Heap)

* **Stack**: Fixed, fast, primitives, function calls.
* **Heap**: Dynamic, objects/arrays, references stack pe, data heap pe.

```javascript
let num = 10; // Stack
let obj = { key: "value" }; // Stack ref, heap object
function fn() { let local = {}; } // Stack frame + heap
```

* **GC**: Mark-and-sweep, generational
* **Tips**: Clear timers, event listeners, unnecessary closures
* **Pitfalls**: Global vars leaks, large heaps slow GC.

---

## Overall Tips & Best Practices

* Let/const prefer karo var ke upar
* Declarations top pe rakho (hoisting)
* Scope chain aur this samjho
* Async/await use for readable async
* WeakMap/WeakSet for weak references, GC help
* Debugging: Browser console, breakpoints
* Performance: Stack overflow, heap leaks monitor

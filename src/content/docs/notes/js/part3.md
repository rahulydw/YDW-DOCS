---
title: JavaScript Functions
---

# JavaScript Functions

Functions JavaScript mein **reusable code blocks** hote hain jo call hone par execute hote hain.  
Types of Functions: **Normal (Declaration/Expression)**, **Arrow**, **Anonymous**, aur **IIFE**.  

---

## 1. Function Declaration (Normal Functions)

```js
function add(a, b) {
  return a + b;
}

add(2, 3); // 5
````

✅ **Key Points**

* Hoisted hote hain → code ke kahin bhi call kar sakte ho.
* `this` keyword dynamically bind hota hai.
* `arguments` object available hota hai.
* `new` ke saath constructor ban sakte hain.

**When to Use:**

* Object/class methods.
* Jab hoisting useful ho.
* Constructors banane ke liye.
* Debugging ke liye named functions.

**Avoid When:**

* Short callbacks (arrow better).
* Immediate execution chahiye (IIFE better).
* `this` ko preserve karna ho (arrow better).

---

## 2. Function Expression

```js
const multiply = function(x, y) {
  return x * y;
};

multiply(4, 5); // 20
```

✅ **Key Points**

* Hoisted nahi hote (sirf variable hoist hota hai).
* Named ya anonymous ho sakte.
* Variable mein store hone ki wajah se pass kar sakte as arguments.

**When to Use:**

* Callbacks ke liye.
* Conditional function definitions.
* Jab hoisting avoid karna ho.

**Avoid When:**

* Simple one-liners → arrow better.
* Debugging ke liye named functions prefer.

---

## 3. Arrow Functions (ES6)

```js
const subtract = (a, b) => a - b;

const log = (msg) => {
  console.log(msg);
  return "done";
};
```

✅ **Key Points**

* Concise syntax.
* Lexical `this` → outer scope se inherit.
* No `arguments` object.
* Constructors nahi ban sakte (`new` use karne pe error).
* No prototype property.

**When to Use:**

* Short callbacks (`map`, `filter`, `reduce`).
* Jab `this` preserve karna ho (class methods, event handlers).
* Functional programming style.

**Avoid When:**

* Constructor ya prototype methods ke liye.
* Recursion (named expression better).
* Jab `arguments` chahiye.

---

## 4. Anonymous Functions

```js
setTimeout(function() {
  console.log("Hi");
}, 1000);
```

✅ **Key Points**

* No name → mostly callbacks ya expressions.
* Debugging tough (stack trace mein `anonymous`).
* Hoisted nahi agar expression mein ho.

**When to Use:**

* One-time callbacks (event listeners, timers).
* IIFE ke andar.
* Quick inline tasks.

**Avoid When:**

* Recursion ya debugging (named better).
* Complex logic (readability ke liye name do).

---

## 5. IIFE (Immediately Invoked Function Expression)

```js
(function() {
  console.log("IIFE executed");
})(); 

// Arrow style
(() => {
  console.log("Arrow IIFE");
})();
```

✅ **Key Points**

* Function create hote hi execute.
* Private scope banata hai (global pollution avoid).
* Mostly pre-ES6 modules mein popular.

**When to Use:**

* Initialization code.
* Variable isolation.
* Async IIFE for `await` at top-level.

**Avoid When:**

* Modern projects → `import/export` use karo.
* Jab function reuse karna ho.

---

## Comparison Table

| Type                 | Hoisted | `this` Binding | `arguments` | Constructor Use |
| -------------------- | ------- | -------------- | ----------- | --------------- |
| Function Declaration | ✅ Yes   | Dynamic        | ✅ Yes       | ✅ Yes           |
| Function Expression  | ❌ No    | Dynamic        | ✅ Yes       | ✅ Yes           |
| Arrow Function       | ❌ No    | Lexical        | ❌ No        | ❌ No            |
| Anonymous Function   | ❌ No    | Dynamic        | ✅ Yes       | ✅ Yes           |
| IIFE                 | ❌ No    | Depends        | ✅ Yes       | ❌ No            |

---

⚡ **Summary**

* **Normal functions** → general purpose, hoisting, constructors.
* **Expressions** → stored in variables, flexible for callbacks.
* **Arrow functions** → concise, lexical `this`, functional style.
* **Anonymous** → quick tasks, but debugging hard.
* **IIFE** → scope isolation & initialization.


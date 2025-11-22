---
title: ES6+ Features
---

# ES6+ Features

## Overview
ES6 (ECMAScript 2015) aur uske baad ke features ne JavaScript ko modern aur powerful banaya.  
**Focus**: Template Literals, let/const vs var, Classes, Modules.

---

## 1. Template Literals

Template literals use backticks (`) for dynamic and multi-line strings.

```javascript
const name = "Alice";
const str = `Hello, ${name}!`; // Backticks

const multi = `
  Line 1
  Line 2
`;

const sum = `Total: ${1 + 2}`; // Total: 3
````

### Tagged Templates

Tagged templates allow custom string processing.

```javascript
function tag(strings, ...values) {
  return strings[0] + values.map(v => v.toUpperCase()).join("");
}
const result = tag`Hello ${"world"}!`; // "HellowORLD!"
```

> **Use**: Dynamic strings, multi-line, tagged templates for formatting.
> 💡 **Tips**: Use for JSX-like strings `<div>${content}</div>`, always sanitize user input.
> ⚠️ **Pitfalls**: Large multi-line strings can be slow, understand tagged templates for raw strings.

---

## 2. let, const vs var

### var

Function-scoped, hoisted, allows re-declaration.

```javascript
var x = 10;
var x = 20; // OK
if (true) { var y = 30; }
console.log(y); // 30 (block ignored)
```

⚠️ **Pitfalls**: Leaks, overwrites, hoisting confusion.

### let

Block-scoped, Temporal Dead Zone (TDZ), no re-declaration.

```javascript
let a = 10;
// let a = 20; // SyntaxError
if (true) { let b = 30; }
console.log(b); // ReferenceError
```

> **Use**: Reassignable variables.

### const

Block-scoped, TDZ, immutable binding (but object properties mutable).

```javascript
const x = 10;
// x = 20; // TypeError
const obj = { a: 1 };
obj.a = 2; // OK
```

> **Use**: Default choice for constants.
> 💡 **Tips**: Prefer const, use deep freeze for true immutability.
> ⚠️ **Pitfalls**: const objects are mutable, var in loops causes closure issues.

---

## 3. Classes

Classes provide a cleaner syntax for prototype-based OOP.

```javascript
class Person {
  constructor(name, age) { this.name = name; this.age = age; }
  greet() { return `Hi, I'm ${this.name}`; }
  static info() { return "Person class"; }
}
const p = new Person("Alice", 30);
```

### Inheritance

```javascript
class Student extends Person {
  constructor(name, age, grade) {
    super(name, age);
    this.grade = grade;
  }
  study() { return `${this.name} studies in ${this.grade}`; }
}
const s = new Student("Bob", 20, "A");
```

> **Details**: Uses constructor, this, super, static methods, strict mode, prototype-based.
> 💡 **Tips**: Use getters/setters, private fields (#), and mixins for flexibility.
> ⚠️ **Pitfalls**: No multiple inheritance, forgetting super call, calling static methods on instances, TDZ issues.

---

## 4. Modules

Modules enable better code organization with imports/exports.

```javascript
// module.js
export const x = 10;
export function fn() { return "Hello"; }
export default class MyClass {}

// main.js
import { x, fn } from "./module.js";
import MyClass from "./module.js";
import * as Module from "./module.js";
```

> **Details**: Named/default exports, dynamic import, strict mode, live bindings.
> 💡 **Tips**: Rename imports, use dynamic import for code splitting, create barrel files.
> ⚠️ **Pitfalls**: Circular imports, default vs named confusion, relative paths, CommonJS interop issues.

---

## Best Practices, Tips, Tricks, Pitfalls

### ✅ Best Practices

```javascript
// Default
const x = 10;
let y = 20; // if reassign needed
```

* Prefer template literals over string concatenation.
* Use classes for OOP, functional patterns for small utilities.
* Always use modules, avoid globals.
* Use linters for consistent ES6+ usage.

### 💡 Tips & Tricks

```javascript
// Template literals in loops
const html = items.map(i => `<li>${i}</li>`).join("");

// Freeze arrays/objects
Object.freeze(obj);

// Class private fields
class MyClass { #private; }

// Barrel files
export * from "./file.js";
```

### ❌ Pitfalls

```javascript
var x = 10; // scope leaks and bugs
```

* Template literals risk XSS if not sanitized.
* Deep class inheritance hierarchies add complexity.
* Module CORS issues in browsers.
* TDZ errors with `let`/`const`.

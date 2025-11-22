---
title: JavaScript Data Types
---

# JavaScript Data Types

JavaScript mein do main categories hain data types ki:

- **Primitive Data Types** → Immutable (copy by value).
- **Non-Primitive Data Types** → Mutable (copy by reference).

---

## 📌 Primitive Data Types

### 1. String
- **Description:** Textual data. `"Hello"`, `'World'`.
- **Properties:**
  - `length` → String length.
- **Methods:**
  - `toUpperCase()`, `toLowerCase()`
  - `charAt(index)`
  - `indexOf()`, `lastIndexOf()`
  - `includes()`, `startsWith()`, `endsWith()`
  - `slice(start,end)`, `substring(start,end)`
  - `replace()`, `replaceAll()`
  - `split(separator)`
  - `trim()`
  - `concat(str)`
  - `repeat(count)`
  - `match(regex)`, `search(regex)`

---

### 2. Number
- **Description:** Integers & floats → `42`, `3.14`.
- **Properties:**
  - `MAX_VALUE`, `MIN_VALUE`
  - `NaN`, `POSITIVE_INFINITY`, `NEGATIVE_INFINITY`
- **Methods:**
  - `toFixed(digits)`
  - `toPrecision(n)`
  - `toString(radix)`
  - `valueOf()`
  - `Number.isNaN(value)`
  - `Number.isFinite(value)`
  - `parseInt(str, radix)` (global bhi)
  - `parseFloat(str)` (global bhi)

---

### 3. Boolean
- **Description:** `true` / `false`.
- **Methods:**
  - `toString()`
  - `valueOf()`

---

### 4. Null
- **Description:** Intentional absence of value → `null`.

---

### 5. Undefined
- **Description:** Variable declared but not assigned → `let x;`.

---

### 6. Symbol
- **Description:** Unique identifiers → `Symbol("id")`.
- **Properties:**
  - `description`
- **Methods:**
  - `toString()`, `valueOf()`
  - `Symbol.for(key)`, `Symbol.keyFor(sym)`

---

### 7. BigInt
- **Description:** Arbitrary large integers → `123n`.
- **Methods:**
  - `toString(radix)`
  - `valueOf()`

---

## 📌 Non-Primitive Data Types

### 1. Object
- **Description:** Key-value pairs → `{name: "Rahul"}`.
- **Methods:**
  - `hasOwnProperty(key)`
  - `toString()`, `valueOf()`
  - `Object.keys(obj)`
  - `Object.values(obj)`
  - `Object.entries(obj)`
  - `Object.assign(target, source)`
  - `Object.freeze(obj)`, `Object.seal(obj)`
  - `Object.is(a,b)`
  - `Object.create(proto)`
  - `Object.defineProperty(obj,key,desc)`

---

### 2. Array (Object subtype)
- **Description:** Ordered list → `[1,2,3]`.
- **Properties:** `length`
- **Methods:**
  - `push()`, `pop()`
  - `shift()`, `unshift()`
  - `concat()`, `join()`
  - `slice()`, `splice()`
  - `indexOf()`, `includes()`
  - `forEach()`, `map()`, `filter()`, `reduce()`
  - `sort()`, `reverse()`
  - `find()`, `every()`, `some()`
  - `flat()`, `flatMap()`

---

### 3. Function (Object subtype)
- **Description:** Callable code block.
- **Properties:**
  - `length` (expected args)
  - `name`
  - `prototype`
- **Methods:**
  - `call(thisArg, args)`
  - `apply(thisArg, argsArray)`
  - `bind(thisArg)`
  - `toString()`

---

### 4. Date (Object subtype)
- **Description:** Date & time handling.
- **Methods:**
  - `getFullYear()`, `getMonth()`, `getDate()`
  - `getHours()`, `getMinutes()`, `getSeconds()`
  - `getMilliseconds()`, `getTime()`
  - `setFullYear()`, etc.
  - `toString()`, `toISOString()`, `toLocaleString()`
  - `Date.now()` (static)

---

### 5. Other Objects
- **RegExp:** Pattern matching.
- **Math:** Math constants & functions.
- **JSON:** `JSON.parse()`, `JSON.stringify()`

---

## 🌍 Global Properties
- `Infinity`
- `NaN`
- `undefined`

---

## 🌍 Global Methods
- `eval(code)` (avoid!)
- `isNaN(value)`
- `isFinite(value)`
- `parseInt(str, radix)`
- `parseFloat(str)`
- `encodeURI(uri)`, `decodeURI(uri)`
- `encodeURIComponent(comp)`, `decodeURIComponent(comp)`

---

## 🌍 Math Object
- **Properties:** `PI`, `E`, `LN2`, etc.
- **Methods:** `abs()`, `ceil()`, `floor()`, `round()`, `max()`, `min()`, `pow()`, `sqrt()`, `random()`, `sin()`, `cos()`, `tan()`, `log()`, `exp()`

---

## 🌍 JSON Object
- `JSON.parse(text)`
- `JSON.stringify(obj)`

---

## 🌍 Console Object
- `console.log()`
- `console.error()`
- `console.warn()`
- `console.table()`

---

## 🌍 Global Context
- **Browser:** `window`
- **Node.js:** `global`
- **Universal:** `globalThis`

---

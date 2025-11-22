---
title: JavaScript Type Conversion & Coercion
---

# JavaScript Type Conversion & Coercion

JavaScript ek **dynamically typed** language hai. Variables ka type runtime pe decide hota hai.  

- **Type Conversion (Explicit):** Programmer khud convert karta hai (e.g., `String()`, `Number()`).
- **Type Coercion (Implicit):** JS engine khud convert karta hai operations ke dauran.

---

## 🔹 Type Conversion (Explicit)

### 1. To String
- **Methods:** `String(value)`, `value.toString()`, `` `${value}` ``  
- **Examples:**
```js
String(123)       // "123"
String(true)      // "true"
String(null)      // "null"
[1,2].toString()  // "1,2"
({a:1}).toString() // "[object Object]"
````

* **Pitfall:** Objects ka default `" [object Object]"`, override with custom `toString()`.

---

### 2. To Number

* **Methods:** `Number(value)`, `parseInt()`, `parseFloat()`, `+value`
* **Examples:**

```js
Number("123")     // 123
Number("hello")   // NaN
Number(true)      // 1
parseInt("10px")  // 10
parseFloat("3.14abc") // 3.14
+"5"              // 5
```

* **Pitfall:** `parseInt("08")` without radix → Octal issue.

---

### 3. To Boolean

* **Methods:** `Boolean(value)`, `!!value`
* **Falsy Values:** `false, 0, -0, 0n, "", null, undefined, NaN`
* **Examples:**

```js
Boolean(0)      // false
Boolean("hi")   // true
Boolean([])     // true
!!null          // false
```

* **Pitfall:** Empty array `{}` and `[]` are truthy.

---

### 4. Other Conversions

* **BigInt:** `BigInt(123)` → `123n`
* **Symbol:** `Symbol("id")`
* **Custom:** Override `valueOf()` or `toString()` for objects.

---

## 🔹 Type Coercion (Implicit)

JS engine automatically converts values during operations.

### 1. Abstract Operations

* **ToPrimitive:** Objects → primitives (via `valueOf()`, `toString()`).
* **ToNumber, ToString, ToBoolean:** Internal conversion rules.

Example:

```js
{} + []   // "[object Object]"
```

---

### 2. Coercion in Operations

#### Arithmetic

```js
"2" + 3     // "23" (concat)
2 + true    // 3 (true → 1)
"5" - 2     // 3
"hi" - 1    // NaN
```

#### Comparison

```js
"2" < 3       // true
1 == "1"      // true
false == 0    // true
null == undefined // true
[] == ![]     // true
```

➡️ Always prefer **`===`** and **`!==`** (no coercion).

#### Logical

```js
0 || "hi"    // "hi"
"ok" && 123  // 123
```

---

### 3. Truthy & Falsy

* **Falsy:** `false, 0, -0, 0n, "", null, undefined, NaN`
* **Truthy:** Sab kuch else (`"0"`, `"false"`, `[]`, `{}`)

---

## 🔹 Conversion vs Coercion

| Aspect      | Conversion (Explicit) | Coercion (Implicit) |
| ----------- | --------------------- | ------------------- |
| **Control** | Programmer            | JS Engine           |
| **Safety**  | Predictable           | Bugs possible       |
| **Example** | `Number("123")`       | `"123" * 1` → `123` |

---

## ⚠️ Common Pitfalls

* `1 + 2 + "3"` → `"33"`
* `NaN` propagates in math ops.
* Loose equality weirdness:

  * `0 == false` → true
  * `"" == false` → true
* `parseInt("010")` → `8` (octal, if no radix).

---

## ✅ Best Practices

* Always use **`===`** and **`!==`**.
* Explicitly convert values (`Number(input)`, `Boolean(val)`).
* Check `NaN` with `isNaN()`.
* Define custom coercion with `Symbol.toPrimitive`.
* Debug types with `typeof` and `console.log`.

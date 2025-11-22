---
title: JavaScript Control Flow
description: Learn about conditionals, loops, break/continue, and ternary operator in JavaScript with examples, tips, and best practices.
---

# JavaScript Control Flow ⚡

Control flow decide karta hai **code execution ka path**.  
Ye mainly do cheezein handle karta hai:  
1. **Decision making** → `if`, `else`, `switch`  
2. **Repetition** → `for`, `while`, `do-while`, etc.  

---

## 1. Conditional Statements

### a. If Statement
```js
let age = 18;
if (age >= 18) {
  console.log("Adult hai");
}
````

* Condition true ho to code block run.
* Falsy values: `false, 0, "", null, undefined, NaN`.

✅ Use: Simple checks, input validation.
❌ Avoid: Deeply nested if → readability low.

💡 **Tips**

* Short-circuit checks: `if (obj && obj.prop) {}`
* Always use `===` instead of `==` to avoid coercion bugs.

---

### b. If...Else Statement

```js
let score = 75;
if (score >= 60) {
  console.log("Pass");
} else {
  console.log("Fail");
}
```

* Alternative code run hota hai if false ho.

✅ Use: Binary decisions, success/failure.
❌ Avoid: Too many `else if`, instead use `switch` or mapping.

---

### c. Switch Statement

```js
let day = 3;
switch (day) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  default: console.log("Unknown");
}
```

* Strict equality (`===`) ke saath cases match hote hain.

✅ Use: Fixed multiple values (menus, enums).
❌ Avoid: Complex non-primitive expressions.

💡 **Trick**

* Combine cases:

  ```js
  switch(day) {
    case 1:
    case 2:
      console.log("Weekday");
      break;
  }
  ```

---

## 2. Loops

### a. For Loop

```js
for (let i = 0; i < 5; i++) {
  console.log(i); // 0 to 4
}
```

✅ Use: Known iterations, array traversal.
❌ Avoid: Off-by-one errors.

💡 **Tip** → Reverse loop for safe deletion:

```js
for (let i = arr.length - 1; i >= 0; i--) { ... }
```

---

### b. While Loop

```js
let i = 0;
while (i < 5) {
  console.log(i);
  i++;
}
```

✅ Use: Unknown iterations (e.g., waiting).
❌ Avoid: Forgetting increment → infinite loop.

---

### c. Do...While Loop

```js
let i = 0;
do {
  console.log(i);
  i++;
} while (i < 5);
```

* At least **1 execution guaranteed**.

✅ Use: User prompts, menu display.
❌ Avoid: When you don’t want forced execution.

---

### d. For...Of Loop

```js
const arr = [1, 2, 3];
for (let val of arr) {
  console.log(val);
}
```

✅ Use: Iterables (arrays, strings, maps, sets).
❌ Avoid: Objects (not iterable).

---

### e. For...In Loop

```js
const obj = { a: 1, b: 2 };
for (let key in obj) {
  console.log(key, obj[key]);
}
```

✅ Use: Object keys.
❌ Avoid: Arrays (order not guaranteed).

💡 Always filter own props:

```js
if (obj.hasOwnProperty(key)) { ... }
```

---

## 3. Break and Continue

```js
// Break
for (let i = 0; i < 10; i++) {
  if (i === 5) break;
  console.log(i); // 0-4
}

// Continue
for (let i = 0; i < 5; i++) {
  if (i === 2) continue;
  console.log(i); // 0,1,3,4
}
```

* **Break** → exit loop/switch.
* **Continue** → skip current iteration.

💡 Nested loops ke liye labeled break:

```js
outer: for (let i=0; i<3; i++) {
  for (let j=0; j<3; j++) {
    break outer;
  }
}
```

---

## 4. Ternary Operator

```js
let status = age >= 18 ? "Adult" : "Minor";
```

✅ Use: Short inline if-else.
❌ Avoid: Long chained conditions → unreadable.

💡 Common patterns:

* Nested:

  ```js
  let role = age > 60 ? "Senior" : age > 18 ? "Adult" : "Minor";
  ```
* React/JSX conditional rendering:

  ```jsx
  {isLoggedIn ? <Dashboard /> : <Login />}
  ```

---

## Best Practices 🏆

* Always use `{}` braces even for single-line blocks.
* Prefer `===` over `==`.
* Minimize DOM access inside loops.
* Avoid infinite loops → add counters or break conditions.
* Use `map`, `filter`, `reduce` for arrays (functional style).
* Test with edge cases → empty arrays, falsy values.
* Keep code readable → meaningful names, comments.

---

✨ **Summary**

* Use **if/else** for binary decisions.
* Use **switch** for multiple fixed values.
* Use **for** for known iterations, **while/do-while** for unknown.
* Use **for...of** for values, **for...in** for object keys.
* Use **break/continue** for loop control.
* Use **ternary** for short inline conditions.

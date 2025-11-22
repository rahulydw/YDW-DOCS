---
title: Advanced JavaScript Functions
description: Deep dive into advanced function concepts in JavaScript.
---

# Advanced JavaScript Functions 🚀

Ye section basic functions se aage ke **powerful concepts** cover karta hai.  
Yahan tum dekhoge default params, rest/spread, higher-order functions, closures, callbacks, currying, recursion, aur `this` ke advanced uses.

---

## 1. Default Parameters
```js
function greet(name = "Guest") {
  return `Hello, ${name}`;
}
greet();       // "Hello, Guest"
greet("Rahul"); // "Hello, Rahul"
````

* Parameters ke liye default value set kar sakte ho.
* Agar value pass na ho to default use hoga.

✅ **Use When**: Optional arguments handle karna ho.
❌ **Avoid When**: Complex logic ho → uske liye function ke andar handle karo.

---

## 2. Rest Parameters

```js
function sum(...numbers) {
  return numbers.reduce((acc, n) => acc + n, 0);
}
sum(1, 2, 3, 4); // 10
```

* Multiple args ko ek array me collect karta hai.

✅ **Use When**: Unknown/multiple arguments handle karne ho.
❌ **Avoid When**: Fixed params chahiye.

---

## 3. Spread Operator with Functions

```js
function add(a, b, c) {
  return a + b + c;
}
const nums = [1, 2, 3];
add(...nums); // 6
```

* Array/object values ko spread karke function args me pass karta hai.

✅ **Use When**: Arrays/object easily expand karne ho.
❌ **Avoid When**: Large nested structures expand karna (performance issue).

---

## 4. Higher-Order Functions (HOF)

```js
function operate(a, b, fn) {
  return fn(a, b);
}
operate(5, 3, (x, y) => x + y); // 8
```

* Jo function **dusra function accept ya return kare** use HOF kehte hain.

Examples: `map`, `filter`, `reduce`.

✅ **Use When**: Functional programming, clean code, reusability.
❌ **Avoid When**: Overcomplication ho simple tasks ke liye.

---

## 5. Closures

```js
function outer() {
  let count = 0;
  return function inner() {
    count++;
    return count;
  };
}
const counter = outer();
counter(); // 1
counter(); // 2
```

* Function apne lexical scope ke variables ko yaad rakhta hai.

✅ **Use When**: Private data, encapsulation, stateful functions.
❌ **Avoid When**: Memory leaks ho (unused closures rakhna).

---

## 6. Callback Functions

```js
setTimeout(() => console.log("Hello after 1s"), 1000);
```

* Function jo dusre function ko arg ke roop me diya jata hai.

✅ **Use When**: Async tasks (timers, events, API calls).
❌ **Avoid When**: Nested callbacks → "callback hell". Promises/async-await better.

---

## 7. Currying

```js
function curry(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}
curry(1)(2)(3); // 6
```

* Function ko multiple functions me tod dete hain jo ek ek arg lete hain.

✅ **Use When**: Reusability, functional style programming.
❌ **Avoid When**: Simple functions ke liye unnecessary complexity.

---

## 8. Recursion

```js
function factorial(n) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}
factorial(5); // 120
```

* Function khud ko call karta hai until base condition.

✅ **Use When**: Tree/graph traversal, factorial, Fibonacci.
❌ **Avoid When**: Deep recursion → stack overflow risk.

---

## 9. `this` Keyword

```js
const obj = {
  name: "Rahul",
  greet() {
    console.log(this.name);
  },
};
obj.greet(); // "Rahul"
```

* `this` execution context pe depend karta hai.

✅ **Use When**: Object methods, dynamic context.
❌ **Avoid When**: Arrow functions me (lexical `this` hota hai).

---

## 10. call, apply, bind

```js
function intro(city) {
  console.log(`${this.name} from ${city}`);
}

const user = { name: "Rahul" };

intro.call(user, "Delhi");      // Rahul from Delhi
intro.apply(user, ["Mumbai"]);  // Rahul from Mumbai

const boundIntro = intro.bind(user);
boundIntro("Lucknow"); // Rahul from Lucknow
```

* **call**: args as comma-separated.
* **apply**: args as array.
* **bind**: function ka naya version jisme `this` permanently fix ho jata hai.

✅ **Use When**: Dynamic `this` control karna ho.
❌ **Avoid When**: Arrow functions ke sath (they don’t have their own `this`).

---

## Summary ✨

* **Default Params** → Optional values handle karo.
* **Rest/Spread** → Multiple args ya arrays expand karo.
* **HOF** → Clean, functional style programming.
* **Closures** → Private state maintain karo.
* **Callbacks** → Async code handle, lekin Promises/async-await better.
* **Currying** → Reusable function chains.
* **Recursion** → Problems with repeated smaller cases.
* **this / call / apply / bind** → Execution context control.

---

💡 Pro Tip: Modern JS code me **arrow functions, HOF, closures aur async-await** sabse zyada use hote hain.
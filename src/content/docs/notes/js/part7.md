---
title: JavaScript Objects
---

# JavaScript Objects

## Overview
Objects key-value pairs ka collection hote hain jahan:  

- **Keys**: strings ya symbols  
- **Values**: koi bhi type (primitive, object, function)  
- Objects **mutable** hote hain, reference se pass hote hain.  
- Use: Data store, configuration, simulate classes.  

```js
const person = {
  name: "Alice",
  age: 30,
  greet() { console.log("Hi"); }
};
````

---

## 1. Object Literals

```js
const obj = {
  key1: "value1",       // String key
  2: "number key",      // Numeric key (internally string)
  [computedKey]: "dyn", // Computed property
  method() { return "hi"; } // ES6 shorthand method
};
```

**Tips:** Shorthand: `const name="Bob"; const obj={name};`

**Pitfalls:** Duplicate keys overwrite. Order not guaranteed for old JS, modern JS preserves insertion order.

---

## 2. Properties

* **Access**

```js
person.name;      // Dot notation
person["age"];    // Bracket notation
```

* **Add / Modify**

```js
person.city = "NY";
```

* **Delete**

```js
delete person.age;
```

* **Computed Property**

```js
let prop = "dynamic";
const obj = {[prop]: "value"};
```

* **Check Existence**

```js
"key" in obj
obj.hasOwnProperty("key")
obj.key !== undefined
```

* **Descriptors**

```js
Object.defineProperty(obj, "key", {value: 1, writable: false});
Object.getOwnPropertyDescriptor(obj, "key");
```

* **Tips:** Optional chaining: `obj?.deep?.prop`

---

## 3. Methods

```js
const obj = {
  method: function() { return this.prop; }, // Traditional
  arrow: () => "arrow",                     // Arrow (this lexical)
  shorthand() { return "short"; }           // ES6 shorthand
};

const calc = { add(a,b){return a+b;} };
calc.add(2,3); // 5
```

**Pitfalls:** Arrow method loses `this` context in objects.

---

## 4. Object Static Methods

```js
Object.keys({a:1,b:2});    // ["a","b"]
Object.values({a:1,b:2});  // [1,2]
Object.entries({a:1,b:2}); // [["a",1],["b",2]]

Object.assign({}, {a:1}, {b:2}); // Clone/merge
Object.freeze({a:1});             // Immutable
Object.seal({a:1});               // No add/delete
Object.create(proto);             // New object with proto
Object.fromEntries([["a",1]]);    // Object from entries
Object.is(val1, val2);            // SameValue check
```

---

## 5. Spread & Rest Operators

* **Spread** → Copy / Merge

```js
const newObj = { ...obj1, ...obj2, newKey:"val" };
```

* **Rest** → Destructuring mein baki collect

```js
const {a, ...rest} = {a:1, b:2, c:3}; // rest={b:2,c:3}
```

**Tips:** Shallow copy, deep copy via JSON methods or libraries.

---

## 6. Destructuring

```js
const {name, age} = person;               // name="Alice", age=30
const {name:fullName} = person;           // alias
const {address:{city}} = person;          // nested
const {gender="unknown"} = person;        // default
function greet({name, age=18}){}          // function param destruct
```

**Pitfalls:** Undefined object → TypeError. Optional chaining recommended.

---

## 7. Prototypes & Inheritance

* Prototype chain: `obj.__proto__` or `Object.getPrototypeOf(obj)`
* Constructor Functions:

```js
function Person(name){ this.name=name; }
Person.prototype.greet=function(){};
const p=new Person("Alice");
```

* Classes:

```js
class Person {
  constructor(name){ this.name=name; }
  greet(){}
}
```

**Tips:** Mixins via `Object.assign(Child.prototype, mixin)`
**Pitfalls:** Arrow functions in prototype → lose `this`.

---

## 8. Tips, Tricks, Best Practices, Pitfalls

✅ **Tips**

* Deep clone: `structuredClone(obj)`
* Object as Map: Map better for any key types
* Nullish coalescing: `obj?.prop ?? default`

💡 **Tricks**

* Empty check: `Object.keys(obj).length===0`
* Merge override: `{...obj1, ...obj2}`

⚡ **Best Practices**

* Prefer immutable updates
* Type check: `typeof obj==="object" && obj!==null`
* Use modules, avoid globals

❌ **Pitfalls**

* Reference copy affects original
* `for...in` iterates prototype → use `hasOwnProperty`
* Circular refs → `JSON.stringify` error
* Symbols as keys hidden in keys/values
* Object.assign overwrites carefully

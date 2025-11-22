---
title: JavaScript Arrays
---

# JavaScript Arrays

## Overview
JavaScript me **Arrays** ek ordered collection hote hain elements ke, jo **kisi bhi type** ke ho sakte hain (numbers, strings, objects, functions).  

- **Zero-based indexing** use hoti hai.  
- **Length dynamic** hoti hai (auto-grow/shrink).  
- Arrays internally **objects** hote hain but special behavior ke sath (length property, array methods).  
- **Check karne ke liye:** `Array.isArray(value)`.  
- **Subclass of Object** → `arr.constructor === Array`.  

**Use Cases:** lists store karna, data manipulation, APIs se multiple results handle karna.

---

## Array Creation

```js
// Literal
const arr = [1, 2, 3];

// Constructor
const arr2 = new Array(1, 2, 3);
const holes = new Array(5); // length=5, sparse array

// From methods
Array.from("hello"); // ["h", "e", "l", "l", "o"]
Array.of(1, 2, 3);   // [1, 2, 3]

// Spread copy
const newArr = [...arr];

// Sparse example
const a = [];
a[100] = "x";
console.log(a.length); // 101, but holes in 0–99
````

---

## Properties

* **length** → number of elements (highest index + 1).
* **prototype** → Array.prototype se methods inherit hote hain.
* **iterable** → `arr[Symbol.iterator]`.

Example:

```js
const arr = [1, 2, 3];
arr.length = 2; 
console.log(arr); // [1, 2]
```

---

## Array Methods

### Mutating (Original Modify)

```js
arr.push(4);   // Add end
arr.pop();     // Remove end
arr.unshift(0);// Add start
arr.shift();   // Remove start

arr.splice(1, 2, "x"); // Insert/replace
arr.sort((a, b) => a - b); // Numeric sort
arr.reverse(); // In-place reverse

arr.fill(0, 1, 3); 
arr.copyWithin(1, 0, 2);
```

### Non-Mutating (Return New)

```js
arr.concat([4, 5]);  
arr.slice(1, 3);  
arr.join("-"); 
arr.flat(2); 
arr.flatMap(x => [x, x * 2]);
```

### Iteration Methods

```js
// forEach
[1,2,3].forEach(x => console.log(x));

// map
[1,2,3].map(x => x*2); // [2,4,6]

// filter
[1,2,3].filter(x => x > 1); // [2,3]

// reduce
[1,2,3].reduce((sum, x) => sum + x, 0); // 6

// some & every
[1,2,3].some(x => x > 2);   // true
[1,2,3].every(x => x > 0); // true

// find
[1,2,3].find(x => x > 1); // 2
```

### Other Useful

```js
arr.includes(2); 
arr.indexOf(2); 
arr.lastIndexOf(2); 

arr.keys(); 
arr.values(); 
arr.entries(); 

arr.at(-1); // last element
```

---

## Array Destructuring

```js
const [a, b] = [1, 2, 3];   // a=1, b=2
const [x=0, y=0] = [5];     // x=5, y=0
const [,,third] = [1,2,3];  // third=3
const [head, ...rest] = [1,2,3,4]; // rest=[2,3,4]

// Swap
let p=1, q=2;
[p, q] = [q, p];
```

---

## Hidden Concepts

* **Sparse Arrays** → `[1,,3]` hole skip hota hai.
* **Length Behavior** → `arr.length = 0` empty kar deta hai.
* **Array-like Objects** → e.g. `arguments`, `NodeList` → convert using `Array.from()`.
* **Typed Arrays** → Binary data ke liye (Uint8Array, Float32Array).
* **Performance** → `push/pop` fast, `shift/unshift` slow (O(n)).
* **New ES2023 Methods** →

  * `arr.toReversed()`, `arr.toSorted()`, `arr.toSpliced()`, `arr.with()` → immutable versions.

---

## Tips, Tricks, Best Practices

✅ **Tips**

* Unique: `[...new Set(arr)]`
* Shuffle: `arr.sort(() => Math.random() - 0.5)`
* Range: `Array.from({length:5}, (_,i)=>i)`

✅ **Best Practices**

* Prefer `map/filter/reduce` over loops.
* Use `const` for immutability.
* Always check `Array.isArray(value)`.

⚠️ **Pitfalls**

* Sort default string-based: `[10, 2].sort()` → `[10, 2]`
* Reference trap: `const copy = arr;` → modifies original.
* Reduce without initial value on empty array → error.
* ForEach return ignore hota hai.

---
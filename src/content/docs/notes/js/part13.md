---
title: JavaScript OOP (Object-Oriented Programming)
---

# JavaScript OOP (Object-Oriented Programming) Notes (Hinglish Mein)

## OOP Ka Overview aur Theory
Object-Oriented Programming (OOP) ek programming paradigm hai jo objects aur classes ke around data aur behavior ko organize karta hai. JavaScript prototype-based hai, aur ES6 classes syntactic sugar deti hain. Ye notes master level ke hain, practical examples ke saath.

**OOP ke 4 Main Pillars**:
- Encapsulation: Data aur methods ek unit mein.
- Inheritance: Ek class dusre ki properties inherit kare.
- Polymorphism: Same interface, different implementations.
- Abstraction: Implementation hide, interface expose.

---

## OOP Pillars in JS

### Encapsulation
Data aur methods ek unit (class) mein band, controlled access via getters/setters.  
**JS Implementation**: Closures, private fields (`#`), module scope.

### Inheritance
Ek object/class dusre ke properties/methods inherit karta hai.  
**JS Implementation**: Prototypes aur ES6 classes (single inheritance).

### Polymorphism
Same interface, multiple implementations.  
**JS Implementation**: Runtime via prototype chain, dynamic dispatch.

### Abstraction
Implementation hide, only interface expose.  
**JS Implementation**: Functions, objects se simulate.

---

## JS OOP Features: Possible aur Not Possible

### Possible in JS
- Encapsulation using closures, private fields (`#`), and module scope.
- Inheritance through prototypal mechanisms or classes.
- Polymorphism via runtime prototype chain and dynamic dispatch.
- Abstraction with functions, objects, and simulated interfaces.

### Not Possible in JS (C++ Style)
- True private/protected members; private fields (`#`) are the closest equivalent.
- Direct multiple inheritance; use mixins or composition instead.
- Compile-time polymorphism like function overloading; not supported in JS.
- Pure abstract classes; requires manual checks.
- Static typing; JS is dynamically typed, no type-based dispatch.

---

## Prototype and Prototypal Inheritance

```javascript
const parent = { greet() { return "Hello"; } };
const child = Object.create(parent);
child.name = "Alice";
console.log(child.greet()); // "Hello" (from parent)
console.log(child.__proto__ === parent); // true
```

- **Property Lookup**: Follows chain: child -> parent -> Object.prototype -> null.
- **Example**:

```javascript
const animal = { sound: () => "Some sound" };
const dog = Object.create(animal);
dog.bark = () => "Woof";
console.log(dog.sound()); // "Some sound"
console.log(dog.bark()); // "Woof"
```

- **Tips**: Use `Object.getPrototypeOf` or `SetPrototypeOf`; avoid `__proto__`.
- **Pitfalls**: Long prototype chains slow down lookup; shared prototype mutations affect all instances.

---

## Constructor Functions

```javascript
function Person(name) {
  this.name = name; // Instance property
  this.greet = function() { return `Hi, ${this.name}`; };
}
Person.prototype.sayAge = function(age) { return `${this.name} is ${age}`; }; // Shared
const p = new Person("Alice");
console.log(p.greet()); // "Hi, Alice"
console.log(p.sayAge(30)); // "Alice is 30"
```

- **Inheritance Example**:

```javascript
function Student(name, grade) {
  Person.call(this, name); // Parent constructor
  this.grade = grade;
}
Student.prototype = Object.create(Person.prototype);
Student.prototype.study = function() { return `${this.name} studies ${this.grade}`; };
const s = new Student("Bob", "A");
console.log(s.greet()); // "Hi, Bob"
console.log(s.study()); // "Bob studies A"
```

- **Tips**: Use `instanceof`; set `Student.prototype.constructor = Student` to fix constructor reference.
- **Pitfalls**: Forgetting `new` binds `this` to global/window; overwriting prototype breaks inheritance.

---

## ES6 Classes

```javascript
class Person {
  constructor(name) { this.name = name; }
  greet() { return `Hi, ${this.name}`; } // Prototype method
  static info() { return "Person class"; } // Class method
}
const p = new Person("Alice");
console.log(p.greet()); // "Hi, Alice"
console.log(Person.info()); // "Person class"
```

- **Inheritance Example**:

```javascript
class Student extends Person {
  constructor(name, grade) {
    super(name);
    this.grade = grade;
  }
  study() { return `${this.name} studies ${this.grade}`; }
}
const s = new Student("Bob", "A");
console.log(s.greet()); // "Hi, Bob"
console.log(s.study()); // "Bob studies A"
```

- **Tips**: Use getters/setters and mixins (`Object.assign`) for flexibility.
- **Pitfalls**: Forgetting `super` call; no multiple inheritance; TDZ errors for undeclared variables.

---

## Encapsulation in JS

- **Closures**:

```javascript
function createCounter() {
  let count = 0;
  return {
    increment() { count++; return count; },
    getCount() { return count; }
  };
}
const counter = createCounter();
console.log(counter.getCount()); // 0
console.log(counter.increment()); // 1
```

- **Private Fields**:

```javascript
class Counter {
  #count = 0;
  increment() { this.#count++; }
  getCount() { return this.#count; }
}
const c = new Counter();
console.log(c.getCount()); // 0
```

- **Weak/Prefix Convention**: Use `_secret` for pseudo-private properties.
- **Pitfalls**: Closures can cause memory leaks; private fields unsupported in Node versions before `14`.

---

## Polymorphism in JS

```javascript
class Animal { sound() { return "Some sound"; } }
class Dog extends Animal { sound() { return "Bark"; } }
const animals = [new Animal(), new Dog()];
animals.forEach(a => console.log(a.sound())); // "Some sound", "Bark"
```

- **Interface Simulation**:

```javascript
const quackable = { quack: () => "Quack" };
const barkable = { bark: () => "Woof" };
function makeSound(obj) { return obj.quack?.() || obj.bark?.(); }
console.log(makeSound(quackable)); // "Quack"
```

- **Tips**: Use optional chaining (`?.`) and Symbols for unique methods.
- **Pitfalls**: Overwriting prototypes can break polymorphism; duck typing may lead to errors.

---

## Inheritance in JS

- **Prototypal**:

```javascript
const parent = { x: 1 };
const child = Object.create(parent);
console.log(child.x); // 1
```

- **Classes**:

```javascript
class Parent { x = 1; }
class Child extends Parent {}
console.log(new Child().x); // 1
```

- **Tips**: Prefer composition over deep inheritance; use mixins for flexibility.
- **Pitfalls**: Deep inheritance chains slow performance; missing `super` causes errors.

---

## Abstraction in JS

- **Functions**:

```javascript
function createCalculator() {
  return { add(a, b) { return a + b; } };
}
const calc = createCalculator();
console.log(calc.add(2, 3)); // 5
```

- **Classes with Throw**:

```javascript
class Shape { draw() { throw new Error("Must implement draw"); } }
class Circle extends Shape { draw() { return "Drawing circle"; } }
```

- **Tips**: Export only the interface; use `Symbol.toStringTag` for custom type strings.
- **Pitfalls**: Missing implementations cause runtime errors; over-abstraction complicates code.

---

## Additional Concepts

- Function Overloading: Use a single function with conditionals in JS.
- Operator Overloading: Partially supported via `Symbol.toPrimitive`.
- Interfaces: Achieved via duck typing with objects sharing same methods.

---

## Best Practices, Tips, Tricks, Pitfalls

- Use ES6 classes and closures or private fields for clean code.
- Prefer composition over deep inheritance for maintainability.
- Use mixins and WeakMap for multiple inheritance or private data.
- Check types with `instanceof` or `isPrototypeOf`.
- Debug prototype chains using `console.dir(obj)`.
- **Pitfalls**: Avoid prototype pollution; closures may leak memory; arrow functions in methods break `this` binding.

---
title: JavaScript DOM Manipulation & Events
---

# JavaScript DOM Manipulation & Events Notes (Hinglish Mein)

## DOM aur BOM Ka Overview
JavaScript mein **DOM (Document Object Model)** aur **BOM (Browser Object Model)** browser ke saath interact karne ke liye use hote hain. DOM HTML document ko tree structure mein represent karta hai, jisse elements select, modify, aur events handle kar sakte. BOM browser ke features (window, navigator, localStorage) provide karta. Ye notes beginner se advanced tak cover karenge: DOM tree, BOM details, selectors, element manipulation, events, event phases, delegation, Web APIs (localStorage, cookies, etc.), aur hidden concepts. Sab structured, no topic skipped, with theory, examples, tips, pitfalls.

---

## DOM and BOM Theory

### DOM (Document Object Model)
- **Kya Hai**: DOM ek programming interface hai jo HTML/XML document ko tree structure mein represent karta hai. Har element, attribute, text ek node hota hai.
- **Kaise Kaam Karta**: Browser HTML parse karta, tree banata (nodes: Document, Element, Text, Attribute). JS se is tree ko manipulate kar sakte.

- **Text Diagram**:
```
Document
└── html
    ├── head
    │   └── title
    └── body
        ├── h1
        └── div
            └── p
```
- **Key Objects**:
  - `document`: Root node, pura HTML access.
  - `window`: Global object, browser window represent (includes BOM).
- **Hidden Concept**: DOM virtual hai, changes memory mein, render engine screen update karta.

### BOM (Browser Object Model)
- **Kya Hai**: Browser ke features expose karta (no official standard, but de facto). Window object core hai.
- **Kaise Kaam Karta**: Window ke methods/properties browser control (tabs, history, location).
- **Components**:
  - `window`: Top-level object, global scope.
  - `navigator`: Browser info (`userAgent`, geolocation).
  - `location`: URL manipulation (`href`, `reload`).
  - `history`: Browser history (`back`, `forward`).
  - `screen`: Device screen info (`width`, `height`).
- **Example**:
```javascript
window.alert("Hi");
location.href = "new-url";
```
- **Hidden**: BOM Web APIs ka part, non-standard but universal in browsers.

---

## Window Object and BOM Details
- **Description**: Global object, sab JS code iske andar run hota. DOM aur BOM dono ka entry point.
- **Key Properties**:
  - `window.document`: DOM ka root.
  - `window.location`: URL access (e.g., `location.pathname`).
  - `window.history`: Navigation (`history.back()`).
  - `window.navigator`: Browser details (`navigator.userAgent`).
  - `window.screen`: Screen info (`screen.width`).
  - `window.innerWidth`/`innerHeight`: Viewport size.
  - `window.localStorage`/`sessionStorage`: Persistent/temporary storage.
- **Key Methods**:
  - `alert()`, `confirm()`, `prompt()`: User dialogs.
  - `setTimeout(fn, ms)`, `setInterval(fn, ms)`: Timers.
  - `clearTimeout(id)`, `clearInterval(id)`: Cancel timers.
  - `requestAnimationFrame(fn)`: Smooth animations.
  - `open(url)`, `close()`: New/close window/tab.
  - `scrollTo(x, y)`, `scrollBy(x, y)`: Scroll control.
- **Example**:
```javascript
window.setTimeout(() => console.log("2s later"), 2000);
console.log(window.innerWidth); // Viewport width
```
- **Tips**: `window.` optional, global vars window pe attach. Development: Avoid polluting window, use modules.

---

## DOM Tree and Working
- **DOM Tree**: Hierarchical structure, nodes types:
  - Element (e.g., `<div>`), Text (content), Attribute (e.g., `class="x"`), Document, Comment.
- **How Works**: Browser HTML parse -> DOM tree -> JS manipulate -> Render tree -> Paint.
- **Key Properties**:
  - `document.documentElement`: `<html>` node.
  - `document.body`: `<body>` node.
  - `document.head`: `<head>` node.
- **Hidden**: DOM changes async, reflow/repaint costly (batch updates). Shadow DOM for encapsulation (e.g., custom elements).

---

## Selecting Elements
DOM elements select karne ke liye methods.

- **`getElementById(id)`**: ID se single element.
  ```javascript
  document.getElementById("myId");
  ```
- **`getElementsByClassName(class)`**: Class se HTMLCollection (live).
  ```javascript
  document.getElementsByClassName("myClass")[0];
  ```
- **`getElementsByTagName(tag)`**: Tag se HTMLCollection.
  ```javascript
  document.getElementsByTagName("p");
  ```
- **`querySelector(selector)`**: CSS selector se first match (Node).
  ```javascript
  document.querySelector(".myClass > div");
  ```
- **`querySelectorAll(selector)`**: All matches, NodeList (static).
  ```javascript
  document.querySelectorAll("input[type='text']");
  ```
- **Others**:
  - `document.forms`, `document.images`: Specific collections.
  - `element.closest(selector)`: Nearest ancestor matching selector.
- **Tips**: `querySelector` modern, flexible. NodeList se Array: `Array.from(nodeList)`. Performance: Specific selectors fast (ID > class > tag).
- **Pitfalls**: Live collections (`getElementsByClassName`) auto-update, `querySelectorAll` static better for predictable code.

---

## Modifying Elements
Elements ke content, attributes, styles change.

- **Text/HTML**:
  - `textContent`: Pure text (safe).
  - `innerHTML`: HTML content (XSS risk).
  - `outerHTML`: Element + content.
  ```javascript
  div.textContent = "New text";
  div.innerHTML = "<b>Bold</b>";
  ```
- **Attributes**:
  - `getAttribute(name)`: Value get.
  - `setAttribute(name, value)`: Set.
  - `removeAttribute(name)`: Remove.
  - `hasAttribute(name)`: Check.
  ```javascript
  img.setAttribute("src", "new.jpg");
  ```
  Special: `element.id`, `element.className`.
- **Classes**:
  - `classList.add("class")`, `.remove("class")`, `.toggle("class")`, `.contains("class")`.
  ```javascript
  div.classList.add("active");
  ```
- **Styles**:
  - `style.property`: Inline CSS (camelCase).
  - `getComputedStyle(element)`: All styles (computed).
  ```javascript
  div.style.backgroundColor = "blue";
  console.log(getComputedStyle(div).fontSize);
  ```
- **Create/Append**:
  - `document.createElement(tag)`: New element.
  - `appendChild(node)`, `append(...nodes)`, `prepend(...nodes)`: Add children.
  - `removeChild(node)`, `remove()`: Remove.
  - `insertBefore(newNode, refNode)`: Insert before.
  ```javascript
  const p = document.createElement("p");
  p.textContent = "New";
  document.body.append(p);
  ```
- **Tips**: Avoid `innerHTML` for user input (XSS). Batch DOM updates to avoid reflows. Development: Template literals for dynamic HTML, sanitize first.
- **Pitfalls**: `innerHTML` re-parses, slow. `removeChild` not found error.

---

## Event Listeners
Events user ya system actions trigger (click, keydown, load).

- **`addEventListener(type, listener, options)`**:
  - `type`: Event name (e.g., `"click"`).
  - `listener`: Callback function.
  - `options`: `{ capture: true, once: true, passive: true }`.
  ```javascript
  button.addEventListener("click", () => console.log("Clicked"));
  ```
- **`removeEventListener(type, listener, options)`**: Same listener remove.
  ```javascript
  button.removeEventListener("click", handler);
  ```
- **Event Object**: Passed to listener, properties:
  - `type`: Event type.
  - `target`: Element triggering event.
  - `currentTarget`: Listener attached element.
  - `preventDefault()`: Stop default action (e.g., form submit).
  - `stopPropagation()`: Stop event bubbling/capturing.
- **Other Methods**:
  - `element.onclick = fn`: Old way, one handler only, avoid.
  - `dispatchEvent(new Event("type"))`: Custom event trigger.
- **Tips**: Use named functions for `removeEventListener`. `once: true` for one-time events. `passive: true` for performance (scroll/touch). Development: Cleanup listeners in SPA (React `useEffect`).
- **Pitfalls**: Memory leaks if listeners not removed. Inline handlers (`onclick="fn()"`) bad practice.

---

## Event Bubbling and Capturing
- **Bubbling**: Event child se parent tak propagate (default).
  ```javascript
  // Click on <p> inside <div> triggers p, then div
  ```
- **Capturing**: Parent se child tak (set `capture: true`).
- **Flow**: Capture phase -> Target phase -> Bubble phase.
- **Example**:
  ```javascript
  div.addEventListener("click", () => console.log("Div"), { capture: true }); // Capture
  p.addEventListener("click", () => console.log("P")); // Bubble
  // Click P: "Div" (capture), "P" (bubble)
  ```
- **Tips**: `stopPropagation()` for specific handling. `stopImmediatePropagation()` same element ke listeners bhi stop. Development: Use bubbling for delegation.
- **Pitfalls**: Overuse `stopPropagation` breaks expected behavior.

---

## Event Delegation
- **Description**: Single parent pe listener lagao, child events handle karo using `event.target`.
- **Syntax**:
  ```javascript
  ul.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") console.log(e.target.textContent);
  });
  ```
- **Advantages**: Dynamic elements handle, less listeners, memory save.
- **When to Use**: Lists, tables, dynamic content.
- **Tips**: Check target with `matches()`: `if (e.target.matches(".class")) {}`. Development: SPA frameworks (React/Vue) internally delegate.
- **Pitfalls**: Wrong target check se bugs. Deep nesting slow `matches`.

---

## Web APIs and Browser Features
Browser ke extra APIs DOM/BOM ke saath.

- **LocalStorage/SessionStorage**:
  - `localStorage`: Persistent key-value (string).
  - `sessionStorage`: Tab close tak.
  ```javascript
  localStorage.setItem("key", "value");
  localStorage.getItem("key");
  ```
  Tips: Use `JSON.stringify`/`parse` for objects. Clear: `localStorage.clear()`.
  Pitfalls: `5-10MB` limit, sync (blocks), no sensitive data (not secure).
- **Cookies**:
  - `document.cookie`: Key-value pairs, server access.
  ```javascript
  document.cookie = "name=value; expires=date; path=/";
  ```
  Tips: Libraries like `js-cookie`. Set `expires` warna session cookie.
  Pitfalls: Size limit (`~4KB`), HTTP overhead.
- **Fetch API**: HTTP requests, promise-based. Covered in async notes.
- **Geolocation**:
  ```javascript
  navigator.geolocation.getCurrentPosition(success, error);
  ```
- **Canvas/WebGL**:
  ```javascript
  canvas.getContext("2d");
  ```
- **History API**:
  ```javascript
  history.pushState(state, title, url); // For SPA routing
  ```
- **IntersectionObserver**: Element visibility check, lazy loading.
  ```javascript
  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) loadImage();
  });
  ```
- **Tips**: Check browser support (`caniuse.com`). Polyfills for old browsers. Development: `localStorage` for user settings, `IntersectionObserver` for infinite scroll.
- **Pitfalls**: APIs async, error handling must. Storage sync slow.

---

## Additional DOM Topics
- **Node Types**: `document.nodeType` (`9`), element (`1`), text (`3`), comment (`8`).
- **Node Properties**:
  - `parentNode`, `children`, `firstChild`, `lastChild`, `nextSibling`, `previousSibling`.
  - `nodeValue` (text/attribute), `textContent` (element).
- **Element Creation**:
  - `document.createDocumentFragment()`: Temp container, no reflows.
  - `cloneNode(deep)`: Copy element (deep for children).
- **Events**:
  - Custom Events:
    ```javascript
    new CustomEvent("myEvent", { detail: data });
    ```
  - Keyboard: `keydown`, `keyup` (`e.key`, `e.code`).
  - Mouse: `click`, `dblclick`, `mousemove` (`e.clientX`/`Y`).
  - Form: `submit`, `input`, `change` (`e.target.value`).
- **Performance**:
  - Batch DOM updates: Use fragment, minimize reflows.
  - Debounce/Throttle: Use Lodash for frequent events (scroll, resize).
- **Shadow DOM**: Encapsulated DOM, custom elements.
  ```javascript
  element.attachShadow({ mode: "open" });
  ```
- **Dataset**: Custom attributes, `data-*`.
  ```javascript
  div.dataset.id = "123"; // <div data-id="123">
  ```
- **Tips**: Virtual DOM (React) real DOM se fast. Development: Use modern APIs (`querySelector`, `addEventListener`).
- **Pitfalls**: Excessive DOM access slow. Memory leaks from listeners.

---

## Best Practices, Tips, Tricks, Pitfalls
- **Best Practices**:
  - Use `querySelectorAll` over `getElementsBy*`.
  - Event delegation for dynamic content.
  - Sanitize user input before `innerHTML`.
  - Cleanup listeners in SPAs (`removeEventListener`).
  - Async DOM updates (`requestAnimationFrame`).
- **Tips & Tricks**:
  - Cache selectors: `const div = document.querySelector(".myClass");`.
  - Toggle classes over inline styles.
  - Custom events for app communication.
  - `localStorage` sync with `storage` event across tabs.
- **Pitfalls**:
  - Event listeners pile up -> memory leaks.
  - `innerHTML` XSS risk, use `textContent`.
  - Reflows: Batch style/layout changes.
  - Cookies sensitive data store mat karo.
  - Old browsers (IE) limited API support.

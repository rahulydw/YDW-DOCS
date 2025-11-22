---
title: Positioning, Transition & Media Querys
---

## Positioning Properties

| Property   | Description (One-Liner)                                                                  |
| ---------- | ---------------------------------------------------------------------------------------- |
| `position` | Element ki positioning method set karta hai (static, relative, absolute, fixed, sticky). |
| `top`      | Element ka top se offset set karta hai (positioned elements ke liye).                    |
| `right`    | Element ka right se offset set karta hai (positioned elements ke liye).                  |
| `bottom`   | Element ka bottom se offset set karta hai (positioned elements ke liye).                 |
| `left`     | Element ka left se offset set karta hai (positioned elements ke liye).                   |
| `z-index`  | Element ka stacking order set karta hai (positioned elements ke liye).                   |
| `float`    | Element ko left ya right float karta hai (text wrapping ke liye).                        |
| `clear`    | Float ke effect ko clear karta hai (none, left, right, both).                            |
| `inset`    | Shorthand for `top`, `right`, `bottom`, aur `left`.                                      |

## Transitions & Animations

|Property|Description (One-Liner)|
|---|---|
|`transition`|Shorthand for all transition properties (property, duration, timing-function, delay).|
|`transition-property`|Transition hone wali CSS property specify karta hai (jaise width, color).|
|`transition-duration`|Transition ka duration set karta hai (seconds ya milliseconds mein).|
|`transition-timing-function`|Transition ki speed curve set karta hai (ease, linear, ease-in, ease-out, etc.).|
|`transition-delay`|Transition start hone ka delay set karta hai.|
|`animation`|Shorthand for all animation properties (name, duration, timing-function, etc.).|
|`animation-name`|@keyframes animation ka name specify karta hai.|
|`animation-duration`|Animation ka duration set karta hai (seconds ya milliseconds mein).|
|`animation-timing-function`|Animation ki speed curve set karta hai (ease, linear, ease-in, etc.).|
|`animation-delay`|Animation start hone ka delay set karta hai.|
|`animation-iteration-count`|Animation kitni baar repeat hoga, set karta hai (number ya infinite).|
|`animation-direction`|Animation ka direction set karta hai (normal, reverse, alternate).|
|`animation-fill-mode`|Animation ke start/ end state ko control karta hai (none, forwards, backwards, both).|
|`animation-play-state`|Animation ko play ya pause karta hai (running, paused).|
|`@keyframes`|Custom animation sequence define karta hai (from/to ya percentage).|

## Media Queries & Responsive

| Property/Feature         | Description (One-Liner)                                                                |
| ------------------------ | -------------------------------------------------------------------------------------- |
| `@media`                 | Media queries define karta hai jo specific conditions par styles apply karta hai.      |
| `min-width`              | Screen width ke minimum value ke liye styles apply karta hai.                          |
| `max-width`              | Screen width ke maximum value ke liye styles apply karta hai.                          |
| `min-height`             | Screen height ke minimum value ke liye styles apply karta hai.                         |
| `max-height`             | Screen height ke maximum value ke liye styles apply karta hai.                         |
| `orientation`            | Device orientation specify karta hai (portrait, landscape).                            |
| `aspect-ratio`           | Viewport ke aspect ratio ke liye styles apply karta hai (width/height).                |
| `min-aspect-ratio`       | Minimum aspect ratio ke liye styles apply karta hai.                                   |
| `max-aspect-ratio`       | Maximum aspect ratio ke liye styles apply karta hai.                                   |
| `resolution`             | Device resolution ke liye styles apply karta hai (dpi, dpcm).                          |
| `min-resolution`         | Minimum resolution ke liye styles apply karta hai.                                     |
| `max-resolution`         | Maximum resolution ke liye styles apply karta hai.                                     |
| `prefers-color-scheme`   | User ke preferred color scheme ke liye styles apply karta hai (light, dark).           |
| `prefers-reduced-motion` | Reduced motion preference ke liye styles apply karta hai (reduce, no-preference).      |
| `vw`                     | Viewport width ka 1% size deta hai (responsive sizing ke liye).                        |
| `vh`                     | Viewport height ka 1% size deta hai (responsive sizing ke liye).                       |
| `vmin`                   | Viewport ke width ya height mein se chhote ka 1% deta hai.                             |
| `vmax`                   | Viewport ke width ya height mein se bade ka 1% deta hai.                               |
| `rem`                    | Root element ke font-size ke relative size deta hai (responsive typography ke liye).   |
| `em`                     | Parent element ke font-size ke relative size deta hai (responsive typography ke liye). |
| `%`                      | Parent element ke size ke percentage mein value deta hai (responsive sizing ke liye).  |
| `clamp()`                | Responsive value set karta hai min, preferred, aur max ke beech.                       |
| `min()`                  | Do ya zyada values mein se chhoti value select karta hai.                              |
| `max()`                  | Do ya zyada values mein se badi value select karta hai.                                |
| `calc()`                 | Mathematical expressions se responsive values calculate karta hai.                     |

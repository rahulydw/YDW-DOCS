---
title: Variables & Miscellaneous
---

## CSS Variables (Custom Properties)

| Feature/Property            | Description (One-Liner)                                                                       |
| --------------------------- | --------------------------------------------------------------------------------------------- |
| `--variable-name`           | Custom property (variable) define karta hai (jaise `--main-color: blue;`).                    |
| `var()`                     | Custom property ka value use karta hai (jaise `var(--main-color)`).                           |
| `var(--variable, fallback)` | Fallback value provide karta hai agar variable undefined ho (jaise `var(--main-color, red)`). |
| `:root`                     | Global scope mein variables define karta hai (root element par).                              |
| `inherit`                   | Parent se variable value inherit karta hai.                                                   |
| `initial`                   | Variable ka default value set karta hai (browser-defined).                                    |
| `unset`                     | Variable ko inherit ya initial state par reset karta hai.                                     |
| `calc()` with `var()`       | Variable ke saath calculations karta hai (jaise `calc(var(--size) * 2)`).                     |

## At-Rules & Other Advanced

|At-Rule/Property|Description (One-Liner)|
|---|---|
|`@import`|External CSS file ya resource ko import karta hai.|
|`@font-face`|Custom font define karta hai (font-family, src, etc.).|
|`@media`|Device ya condition ke basis par styles apply karta hai.|
|`@keyframes`|Animation sequence define karta hai (from/to ya percentage).|
|`@supports`|Browser ke CSS feature support ke basis par styles apply karta hai.|
|`@charset`|CSS file ka character encoding specify karta hai.|
|`@counter-style`|Custom counter styles define karta hai (list-style ke liye).|
|`calc()`|Mathematical expressions se value calculate karta hai.|
|`min()`|Do ya zyada values mein se chhoti value select karta hai.|
|`max()`|Do ya zyada values mein se badi value select karta hai.|
|`clamp()`|Value ko min, preferred, aur max ke beech set karta hai.|
|`counter-increment`|Counter value ko increment karta hai (lists ya numbering ke liye).|
|`counter-reset`|Counter value ko reset karta hai (lists ya numbering ke liye).|
|`counter()`|Counter value ko display karta hai (content property ke saath).|
|`will-change`|Browser ko optimize karne ke liye hint deta hai ki kaunsi property change hogi.|

## Miscellaneous Properties

| Property              | Description (One-Liner)                                                           |
| --------------------- | --------------------------------------------------------------------------------- |
| `overflow`            | Content overflow ko handle karta hai (visible, hidden, scroll, auto).             |
| `overflow-x`          | Horizontal overflow ko handle karta hai.                                          |
| `overflow-y`          | Vertical overflow ko handle karta hai.                                            |
| `visibility`          | Element ki visibility set karta hai (visible, hidden, collapse).                  |
| `cursor`              | Mouse cursor ka style set karta hai (pointer, default, wait, etc.).               |
| `list-style`          | List items ka style set karta hai (shorthand for type, position, image).          |
| `list-style-type`     | List marker ka type set karta hai (disc, circle, decimal, etc.).                  |
| `list-style-position` | List marker ki position set karta hai (inside, outside).                          |
| `list-style-image`    | List marker ke liye custom image set karta hai.                                   |
| `table-layout`        | Table ke layout algorithm ko set karta hai (auto, fixed).                         |
| `border-collapse`     | Table borders ko collapse ya separate karta hai.                                  |
| `border-spacing`      | Table cells ke beech ka spacing set karta hai.                                    |
| `caption-side`        | Table caption ki position set karta hai (top, bottom).                            |
| `empty-cells`         | Empty table cells ka display set karta hai (show, hide).                          |
| `clip-path`           | Element ke visible area ko clip karta hai (shapes ya paths).                      |
| `resize`              | Element ke resizing behavior ko set karta hai (none, both, horizontal, vertical). |
| `user-select`         | Text selection behavior ko control karta hai (auto, none, text).                  |
| `pointer-events`      | Element ke mouse events ko control karta hai (auto, none).                        |
| `transform`           | Element ko transform karta hai (rotate, scale, translate, etc.).                  |
| `transform-origin`    | Transform ka origin point set karta hai (x, y, z).                                |
| `transform-style`     | 3D transforms ke rendering ko control karta hai (flat, preserve-3d).              |
| `perspective`         | 3D elements ke perspective effect ko set karta hai.                               |
| `perspective-origin`  | 3D perspective ka origin point set karta hai.                                     |
| `backface-visibility` | 3D transformed element ka backface visibility set karta hai (visible, hidden).    |

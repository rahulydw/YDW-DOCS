---
title: CSS Units
---

### Absolute Units

Yeh units fixed size ke hote hain, jo device ya context par depend nahi karte.

|Unit|Description (One-Liner)|
|---|---|
|`px`|Pixel, screen resolution ke hisaab se fixed size (1px ≈ 1/96 inch).|
|`cm`|Centimeter, physical measurement (1cm = 10mm).|
|`in`|Inch, physical measurement (1in = 2.54cm).|
|`mm`|Millimeter, physical measurement (1mm = 0.1cm).|
|`pt`|Point, print measurement (1pt = 1/72 inch).|
|`pc`|Pica, print measurement (1pc = 12pt).|

### Relative Units

Yeh units parent element, root element, ya context ke size ke relative hote hain.

|Unit|Description (One-Liner)|
|---|---|
|`em`|Parent element ke font-size ke relative size deta hai.|
|`rem`|Root element (html) ke font-size ke relative size deta hai.|
|`%`|Parent element ke size ke percentage mein value deta hai.|
|`ex`|Current font ke x-height ke relative size deta hai.|
|`ch`|Current font ke "0" character ke width ke relative size deta hai.|

### Viewport-based Units

Yeh units browser ke viewport (visible area) ke size ke relative hote hain.

|Unit|Description (One-Liner)|
|---|---|
|`vw`|Viewport width ka 1% size deta hai.|
|`vh`|Viewport height ka 1% size deta hai.|
|`vmin`|Viewport ke width ya height mein se chhote ka 1% deta hai.|
|`vmax`|Viewport ke width ya height mein se bade ka 1% deta hai.|

### Functional Units

Yeh units specific CSS features jaise Grid ya font-related measurements ke liye use hote hain.

|Unit|Description (One-Liner)|
|---|---|
|`fr`|CSS Grid mein fractional unit, available space ko divide karta hai.|
|`ch`|Current font ke "0" character ke width ke relative size deta hai.|
|`ex`|Current font ke x-height ke relative size deta hai.|

### Other Values

Yeh additional values hain jo units ke saath ya alag se use hote hain.

|Value|Description (One-Liner)|
|---|---|
|`auto`|Browser ko size automatically decide karne deta hai.|
|`inherit`|Parent element se property value inherit karta hai.|
|`initial`|Property ka default value set karta hai.|
|`none`|Property ko disable ya remove karta hai.|
|`calc()`|Mathematical expressions se value calculate karta hai.|
|`var()`|CSS custom property (variable) ka value use karta hai.|

---
title: Box Model & Layout
---

## Box Model Properties

| Property         | Description (One-Liner)                                                      |
| ---------------- | ---------------------------------------------------------------------------- |
| `width`          | Element ke content area ka width set karta hai.                              |
| `height`         | Element ke content area ka height set karta hai.                             |
| `min-width`      | Element ka minimum width set karta hai.                                      |
| `min-height`     | Element ka minimum height set karta hai.                                     |
| `max-width`      | Element ka maximum width set karta hai.                                      |
| `max-height`     | Element ka maximum height set karta hai.                                     |
| `margin`         | Element ke bahar ka spacing set karta hai (shorthand).                       |
| `margin-top`     | Element ke top margin set karta hai.                                         |
| `margin-right`   | Element ke right margin set karta hai.                                       |
| `margin-bottom`  | Element ke bottom margin set karta hai.                                      |
| `margin-left`    | Element ke left margin set karta hai.                                        |
| `padding`        | Element ke content aur border ke beech ka spacing set karta hai (shorthand). |
| `padding-top`    | Element ke top padding set karta hai.                                        |
| `padding-right`  | Element ke right padding set karta hai.                                      |
| `padding-bottom` | Element ke bottom padding set karta hai.                                     |
| `padding-left`   | Element ke left padding set karta hai.                                       |
| `border`         | Element ke border ka style, width, aur color set karta hai (shorthand).      |
| `border-width`   | Border ka width set karta hai.                                               |
| `border-style`   | Border ka style set karta hai (solid, dashed, dotted, etc.).                 |
| `border-color`   | Border ka color set karta hai.                                               |
| `border-radius`  | Border ke corners ko round karta hai.                                        |
| `border-top`     | Top border ka style, width, aur color set karta hai.                         |
| `border-right`   | Right border ka style, width, aur color set karta hai.                       |
| `border-bottom`  | Bottom border ka style, width, aur color set karta hai.                      |
| `border-left`    | Left border ka style, width, aur color set karta hai.                        |
| `box-sizing`     | Element ke size calculation method set karta hai (content-box, border-box).  |
| `outline`        | Element ke bahar non-spacing outline set karta hai (shorthand).              |
| `outline-width`  | Outline ka width set karta hai.                                              |
| `outline-style`  | Outline ka style set karta hai (solid, dashed, etc.).                        |
| `outline-color`  | Outline ka color set karta hai.                                              |
| `outline-offset` | Outline aur border ke beech ka distance set karta hai.                       |
| `box-shadow`     | Element par shadow effect add karta hai.                                     |

## Layout Properties (Flexbox)

| Property          | Description (One-Liner)                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `display`         | Flexbox layout ko enable karta hai (`flex` ya `inline-flex`).                                                                                     |
| `flex-direction`  | Flex items ki direction set karta hai (row, column, row-reverse, column-reverse).                                                                 |
| `flex-wrap`       | Flex items ko wrap ya nowrap set karta hai (nowrap, wrap, wrap-reverse).                                                                          |
| `flex-flow`       | Shorthand for `flex-direction` aur `flex-wrap`.                                                                                                   |
| `justify-content` | Flex items ko main axis par align karta hai (flex-start, flex-end, center, space-between, space-around, space-evenly).                            |
| `align-items`     | Flex items ko cross axis par align karta hai (flex-start, flex-end, center, baseline, stretch).                                                   |
| `align-content`   | Multi-line flex container mein lines ko cross axis par align karta hai (flex-start, flex-end, center, space-between, space-around, space-evenly). |
| `gap`             | Flex items ke beech ka spacing set karta hai (row-gap aur column-gap ka shorthand).                                                               |
| `row-gap`         | Flex rows ke beech ka spacing set karta hai.                                                                                                      |
| `column-gap`      | Flex columns ke beech ka spacing set karta hai.                                                                                                   |
| `flex`            | Shorthand for `flex-grow`, `flex-shrink`, aur `flex-basis`.                                                                                       |
| `flex-grow`       | Flex item ka grow factor set karta hai (relative to others).                                                                                      |
| `flex-shrink`     | Flex item ka shrink factor set karta hai (relative to others).                                                                                    |
| `flex-basis`      | Flex item ka initial size set karta hai (before growing/shrinking).                                                                               |
| `align-self`      | Individual flex item ko cross axis par align karta hai (overrides `align-items`).                                                                 |
| `order`           | Flex item ka order set karta hai (default 0).                                                                                                     |

## Layout Properties (Grid)

|Property|Description (One-Liner)|
|---|---|
|`display`|Grid layout ko enable karta hai (`grid` ya `inline-grid`).|
|`grid-template-columns`|Grid ke columns ki size aur number define karta hai.|
|`grid-template-rows`|Grid ke rows ki size aur number define karta hai.|
|`grid-template-areas`|Grid areas ko named sections ke saath define karta hai.|
|`grid-template`|Shorthand for `grid-template-rows`, `grid-template-columns`, aur `grid-template-areas`.|
|`grid-auto-columns`|Implicit grid columns ka size set karta hai.|
|`grid-auto-rows`|Implicit grid rows ka size set karta hai.|
|`grid-auto-flow`|Implicit grid items ka placement order set karta hai (row, column, dense).|
|`grid`|Shorthand for all grid-template aur grid-auto properties.|
|`gap`|Grid cells ke beech ka spacing set karta hai (row-gap aur column-gap ka shorthand).|
|`row-gap`|Grid rows ke beech ka spacing set karta hai.|
|`column-gap`|Grid columns ke beech ka spacing set karta hai.|
|`justify-items`|Grid items ko main axis (horizontal) par align karta hai (start, end, center, stretch).|
|`align-items`|Grid items ko cross axis (vertical) par align karta hai (start, end, center, stretch).|
|`place-items`|Shorthand for `align-items` aur `justify-items`.|
|`justify-content`|Grid content ko main axis par align karta hai (start, end, center, space-between, space-around, space-evenly).|
|`align-content`|Grid content ko cross axis par align karta hai (start, end, center, space-between, space-around, space-evenly).|
|`place-content`|Shorthand for `align-content` aur `justify-content`.|
|`grid-column`|Grid item ka column placement set karta hai (shorthand for `grid-column-start` aur `grid-column-end`).|
|`grid-row`|Grid item ka row placement set karta hai (shorthand for `grid-row-start` aur `grid-row-end`).|
|`grid-column-start`|Grid item ka starting column line set karta hai.|
|`grid-column-end`|Grid item ka ending column line set karta hai.|
|`grid-row-start`|Grid item ka starting row line set karta hai.|
|`grid-row-end`|Grid item ka ending row line set karta hai.|
|`grid-area`|Grid item ka named area ya span set karta hai (shorthand for `grid-row` aur `grid-column`).|
|`justify-self`|Individual grid item ko main axis par align karta hai (start, end, center, stretch).|
|`align-self`|Individual grid item ko cross axis par align karta hai (start, end, center, stretch).|
|`place-self`|Shorthand for `align-self` aur `justify-self`.|

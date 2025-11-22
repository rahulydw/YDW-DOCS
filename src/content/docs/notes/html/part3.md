---
title: "Attributes"
---

## Global Attributes

| Attribute         | Description (One-Liner)                                             |
| ----------------- | ------------------------------------------------------------------- |
| `accesskey`       | Keyboard shortcut define karta hai element ko access karne ke liye. |
| `class`           | Element ko CSS class ya classes assign karta hai.                   |
| `id`              | Element ko unique identifier deta hai.                              |
| `style`           | Inline CSS styles apply karta hai.                                  |
| `title`           | Element ke baare mein tooltip text deta hai.                        |
| `lang`            | Element ke content ki language specify karta hai.                   |
| `dir`             | Text direction set karta hai (ltr ya rtl).                          |
| `hidden`          | Element ko hide karta hai (display nahi hota).                      |
| `tabindex`        | Tab navigation order set karta hai.                                 |
| `data-*`          | Custom data attributes store karne ke liye.                         |
| `contenteditable` | Element ko editable banata hai ya nahi.                             |
| `draggable`       | Element ko drag-and-drop ke liye enable karta hai.                  |
| `spellcheck`      | Spelling aur grammar check enable ya disable karta hai.             |
| `translate`       | Content ko translate karna hai ya nahi specify karta hai.           |
| `role`            | Element ka ARIA role define karta hai accessibility ke liye.        |
| `aria-*`          | Accessibility properties aur states define karta hai.               |

## Form and Input Attributes

|Attribute|Description (One-Liner)|
|---|---|
|`action`|Form submit hone par data kahan bheja jayega (URL).|
|`method`|Form data bhejne ka method (GET ya POST).|
|`name`|Form ya input ka unique name deta hai.|
|`type`|Input field ka type specify karta hai (text, checkbox, radio, etc.).|
|`value`|Input field ka default ya user-entered value set karta hai.|
|`placeholder`|Input field mein hint text dikhata hai.|
|`required`|Input field ko mandatory banata hai.|
|`disabled`|Input field ko disable karta hai (user interact nahi kar sakta).|
|`readonly`|Input field ko read-only banata hai (edit nahi ho sakta).|
|`maxlength`|Input field mein max characters ki limit set karta hai.|
|`minlength`|Input field mein min characters ki limit set karta hai.|
|`pattern`|Input ke liye regex pattern define karta hai.|
|`autocomplete`|Browser ke autofill feature ko control karta hai.|
|`autofocus`|Page load hone par input field par focus deta hai.|
|`multiple`|Select ya file input mein multiple selections allow karta hai.|
|`accept`|File input ke liye allowed file types specify karta hai.|
|`form`|Input ko specific form se link karta hai (form ID).|
|`checked`|Checkbox ya radio button ko default checked karta hai.|
|`min`|Number ya date input ke liye minimum value set karta hai.|
|`max`|Number ya date input ke liye maximum value set karta hai.|
|`step`|Number ya date input ke liye increment/decrement step set karta hai.|

## Image and Media Attributes

| Attribute  | Description (One-Liner)                                               |
| ---------- | --------------------------------------------------------------------- |
| `src`      | Media file ka source URL specify karta hai.                           |
| `alt`      | Image ke liye alternate text deta hai (accessibility ke liye).        |
| `width`    | Image, video, ya canvas ka width set karta hai (pixels mein).         |
| `height`   | Image, video, ya canvas ka height set karta hai (pixels mein).        |
| `srcset`   | Responsive images ke liye multiple source images deta hai.            |
| `sizes`    | Responsive images ke liye display sizes define karta hai.             |
| `poster`   | Video ke liye thumbnail image specify karta hai.                      |
| `controls` | Audio ya video ke liye playback controls dikhata hai.                 |
| `autoplay` | Media ko page load hone par automatically play karta hai.             |
| `loop`     | Media ko repeatedly play karta hai.                                   |
| `muted`    | Media ko default mute karta hai.                                      |
| `preload`  | Media load hone ka behavior specify karta hai (auto, metadata, none). |

## Link and Navigation Attributes

|Attribute|Description (One-Liner)|
|---|---|
|`href`|Link ka destination URL specify karta hai.|
|`target`|Link khulne ka target set karta hai (_blank, _self, etc.).|
|`rel`|Link ka relationship define karta hai (nofollow, noreferrer, etc.).|
|`download`|File download karne ke liye prompt karta hai.|
|`hreflang`|Linked resource ki language specify karta hai.|
|`type`|Linked resource ka MIME type specify karta hai.|
## Important Specific Attributes

|Attribute|Description (One-Liner)|
|---|---|
|`colspan`|Table cell ka column span set karta hai (`<td>`, `<th>`).|
|`rowspan`|Table cell ka row span set karta hai (`<td>`, `<th>`).|
|`scope`|Table header ka scope define karta hai (row, col, etc.) (`<th>`).|
|`charset`|Character encoding specify karta hai (`<meta>`).|
|`content`|Meta tag ka value ya data deta hai (`<meta>`).|
|`for`|Label ko specific input se link karta hai (`<label>`).|
|`async`|Script ko asynchronously load karta hai (`<script>`).|
|`defer`|Script ko page load hone ke baad execute karta hai (`<script>`).|
|`value`|Element ka default value set karta hai (jaise `<option>`, `<progress>`).|
|`open`|Details ya dialog tag ko default open state mein rakhta hai.|

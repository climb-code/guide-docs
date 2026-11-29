---
title: CSS Values, Data Types and Global Keywords
description: Understand the values CSS properties accept, common CSS data types, and the global keywords that control how declarations resolve.
---

Every CSS declaration pairs a property with a value. The property determines which kinds of values are valid, and the browser uses that value to calculate the style.

```css
.card {
  width: 24rem;
  color: rebeccapurple;
  display: grid;
}
```

Here, `24rem` is a length, `rebeccapurple` is a color, and `grid` is a keyword value. Knowing the value type a property accepts makes CSS easier to read and debug.

## Common CSS data types

CSS specifications use names in angle brackets to describe data types. For example, `<length>` means a length value and `<color>` means a color value.

| Data type | Examples | Common use |
| --- | --- | --- |
| `<length>` | `12px`, `1.5rem`, `2vw` | Widths, spacing, borders |
| `<percentage>` | `50%`, `100%` | Relative sizes and positions |
| `<number>` | `0.8`, `2` | Opacity, line height, stacking order |
| `<integer>` | `3`, `-1` | Grid line numbers, counters |
| `<color>` | `tomato`, `#2563eb`, `rgb(0 0 0 / 50%)` | Text, backgrounds, borders |
| `<image>` | `url("/pattern.svg")`, `linear-gradient(white, gray)` | Backgrounds and masks |
| `<time>` | `200ms`, `1s` | Transitions and animations |
| `<angle>` | `45deg`, `0.5turn` | Rotations and gradients |

A property accepts only the types defined for it. For instance, `opacity` accepts a number, while `width` accepts a length, percentage, or certain keywords such as `auto`.

## Keywords and special values

Many CSS properties accept keywords as values. Keywords are defined by the property, so the same word can have different effects in different contexts.

```css
.panel {
  width: auto;
  overflow: hidden;
  position: relative;
}
```

Values such as `auto`, `none`, `normal`, and `currentColor` are property-specific keywords. Check the property documentation when you are unsure which values it accepts.

Zero can usually be written without a unit for lengths:

```css
.card {
  margin: 0;
  border-width: 0;
}
```

For nonzero lengths, include a unit such as `px`, `rem`, or `%`. Some properties, including `line-height`, `opacity`, and `z-index`, accept unitless numbers.

## CSS-wide keywords

The CSS-wide keywords can be used with almost any property. They control how a declaration relates to inheritance and the cascade.

| Keyword | Effect |
| --- | --- |
| `inherit` | Use the computed value from the parent element. |
| `initial` | Use the property's initial value defined by CSS. |
| `unset` | Act like `inherit` for inherited properties and `initial` for other properties. |
| `revert` | Roll back the value to what it would be from an earlier cascade origin. |
| `revert-layer` | Roll back the value to an earlier cascade layer. |

```css
.notice {
  color: inherit;
  border: initial;
}

.legacy-component {
  all: revert;
}
```

`initial` does not mean “use the browser's usual styling.” It means the property's CSS initial value. For example, the initial value of `display` is `inline`, even though browser styles give headings a block display. Use `revert` when you want earlier user-agent or author styles to apply again.

The `all` property resets nearly all properties on an element to a chosen CSS-wide keyword. It does not affect custom properties, `direction`, or `unicode-bidi`, so use it carefully.

## Invalid values and fallbacks

When the browser can determine during parsing that a value is invalid for its property, it ignores that declaration and can use another valid declaration from the cascade.

```css
.button {
  color: navy;
  color: 12px; /* Invalid for color, so navy remains in effect. */
}
```

For progressive enhancement, put a broadly supported value first and an enhanced value after it:

```css
.card {
  padding: 1rem;
  padding: clamp(1rem, 3vw, 2rem);
}
```

Browsers that understand `clamp()` use the second declaration; others keep the first. The `@supports` rule can also apply styles only when a browser supports a feature.

## Key takeaways

- Each property accepts a defined set of value types and keywords.
- CSS data types such as `<length>`, `<color>`, and `<time>` describe classes of valid values.
- CSS-wide keywords control inheritance and how a declaration participates in the cascade.
- Invalid declarations are ignored, so ordered fallback declarations can support older browsers.
- See [CSS Units and Sizing](/css/css-units-sizing) for length units and [CSS Functions](/css/css-functions) for value-producing functions.

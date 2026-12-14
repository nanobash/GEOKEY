# GEOKEY

[![CI](https://github.com/nanobash/GEOKEY/actions/workflows/ci.yaml/badge.svg)](https://github.com/nanobash/GEOKEY/actions/workflows/ci.yaml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**Georgian keyboard for web text fields.** Type Georgian on an ordinary Latin keyboard in all three Georgian alphabets, and convert text between them. A single JavaScript file with no dependencies.

**[Try the live demo →](https://nanobash.github.io/GEOKEY/)**

| Alphabet | Sample | What it is |
| --- | --- | --- |
| Mkhedruli | საქართველო | The modern Georgian alphabet, including its archaic letters |
| Asomtavruli | ႱႠႵႠႰႧႥႤႪႭ | The oldest alphabet: ancient capital letters |
| Nuskhuri | ⴑⴀⴕⴀⴐⴇⴅⴄⴊⴍ | Medieval small letters, used mainly in church manuscripts |

> If the Asomtavruli or Nuskhuri samples show as boxes, your device has no font for them. Installing [Noto Sans Georgian](https://fonts.google.com/specimen/Noto+Sans+Georgian) fixes it. The demo page brings its own copy.

## Quick start

Download [`src/geokey.js`](src/geokey.js), include it on your page, and attach it to a text field:

```html
<label><input type="checkbox" id="georgian" checked> Georgian</label>
<textarea id="message"></textarea>

<script src="geokey.js"></script>
<script>
  new GEOKEY({ check: true, chbox: "georgian", field: "message", type: 1 });
</script>
```

Typing `gamarjoba` in the textarea now gives **გამარჯობა**. Untick the checkbox, or press <kbd>`</kbd> (backtick) in the field, to type Latin again.

## Options

`new GEOKEY(options)` takes one object with these keys:

| Key | Value | Description |
| --- | --- | --- |
| `type` | `1`, `2` or `3` | The alphabet to type: `1` Mkhedruli, `2` Asomtavruli, `3` Nuskhuri. |
| `field` | ID, element, CSS selector, or an array of them | The `<textarea>` or text `<input>` (`text`, `search`, `url`, `tel`, `email` or `password`) to type into. A selector uses every field it matches. Pass an array to use one keyboard for several fields; a field named twice is attached once. |
| `check` | `true`, `false` or `null` | Whether a checkbox switches the keyboard on and off (see below). |
| `chbox` | ID, element or CSS selector | The checkbox. Needed only when `check` is `true`. |

What `check` does:

| `check` | Checkbox | Keyboard |
| --- | --- | --- |
| `true` | Must exist on the page. | On while the checkbox is ticked. <kbd>`</kbd> in the field toggles it. |
| `false` or `null` | Not needed; leave out `chbox`. | Always on. |

A string is looked up as an ID first, then as a CSS selector, so existing code that passes IDs keeps working. Some examples:

```js
// Several fields, no checkbox
new GEOKEY({ check: null, field: ["subject", "message"], type: 1 });

// Every field with the class "georgian"
new GEOKEY({ check: null, field: ".georgian", type: 1 });

// Elements you already have
new GEOKEY({ check: true, chbox: toggleElement, field: textareaElement, type: 1 });
```

`new` is optional: `GEOKEY({ ... })` works the same.

If the options are wrong (nothing found for `field` or `chbox`, a `field` that isn't a text field, an unknown `type`), GEOKEY throws an error that says what's wrong, and attaches nothing. It shows in the browser console, and you can catch it:

```js
try {
	new GEOKEY({ check: null, field: "message", type: 1 });
} catch (error) {
	console.error(error.message); // GEOKEY: no field found for "message".
}
```

Missing or wrongly typed options throw a `TypeError`. An unknown `type` throws a `RangeError`.

### Upgrading from 1.x

Version 1.x showed an `alert()` pop-up for wrong options and carried on, leaving an instance whose `info()` returned `null`. Since 2.0 it throws instead, so a mistake stops your script where it happens rather than showing visitors a pop-up. If your options are correct, nothing changes. If you relied on `info()` returning `null` to detect a failed setup, use `try`/`catch` instead. The same applies to `transcript()`, below.

## Keyboard layout

GEOKEY follows the standard Georgian layout: each Latin key types the Georgian letter that sounds like it, and <kbd>Shift</kbd> gives a second letter on some keys (`t` ტ, `T` თ). Caps Lock works like Shift, and Shift with Caps Lock on gives the lowercase key. Keys not listed here type normally, and shortcuts with Ctrl, Cmd or Alt are never intercepted. Read-only and disabled fields are left alone.

| Key | Mkhedruli | Asomtavruli | Nuskhuri |
| --- | --- | --- | --- |
| `a` | ა | Ⴀ | ⴀ |
| `b` | ბ | Ⴁ | ⴁ |
| `g` | გ | Ⴂ | ⴂ |
| `d` | დ | Ⴃ | ⴃ |
| `e` | ე | Ⴄ | ⴄ |
| `v` | ვ | Ⴅ | ⴅ |
| `z` | ზ | Ⴆ | ⴆ |
| `T` | თ | Ⴇ | ⴇ |
| `i` | ი | Ⴈ | ⴈ |
| `k` | კ | Ⴉ | ⴉ |
| `l` | ლ | Ⴊ | ⴊ |
| `m` | მ | Ⴋ | ⴋ |
| `n` | ნ | Ⴌ | ⴌ |
| `o` | ო | Ⴍ | ⴍ |
| `p` | პ | Ⴎ | ⴎ |
| `J` | ჟ | Ⴏ | ⴏ |
| `r` | რ | Ⴐ | ⴐ |
| `s` | ს | Ⴑ | ⴑ |
| `t` | ტ | Ⴒ | ⴒ |
| `u` | უ | Ⴓ | ⴓ |
| `f` | ფ | Ⴔ | ⴔ |
| `q` | ქ | Ⴕ | ⴕ |
| `R` | ღ | Ⴖ | ⴖ |
| `y` | ყ | Ⴗ | ⴗ |
| `S` | შ | Ⴘ | ⴘ |
| `C` | ჩ | Ⴙ | ⴙ |
| `c` | ც | Ⴚ | ⴚ |
| `Z` | ძ | Ⴛ | ⴛ |
| `w` | წ | Ⴜ | ⴜ |
| `W` | ჭ | Ⴝ | ⴝ |
| `x` | ხ | Ⴞ | ⴞ |
| `j` | ჯ | Ⴟ | ⴟ |
| `h` | ჰ | Ⴠ | ⴠ |

<details>
<summary>Archaic letters</summary>

| Key | Mkhedruli | Asomtavruli | Nuskhuri |
| --- | --- | --- | --- |
| `E` | ჱ | Ⴡ | ⴡ |
| `I` | ჲ | Ⴢ | ⴢ |
| `V` | ჳ | Ⴣ | ⴣ |
| `Q` | ჴ | Ⴤ | ⴤ |
| `O` | ჵ | Ⴥ | ⴥ |
| `F` | ჶ | — | — |
| `Y` | ჷ | — | — |
| `U` | ჸ | — | — |
| `G` | ჹ | — | — |
| `A` | ჺ | — | — |
| `P` | ჻ | — | — |
| `N` | ჼ | — | — |

The last seven exist only in Mkhedruli. In Asomtavruli and Nuskhuri those keys type normally.
</details>

## API

### `transcript(text, from, to[, callback])`

Converts text between alphabets and returns the result.

```js
var keyboard = new GEOKEY({ check: null, field: "message", type: 1 });

keyboard.transcript("saqarTvelo", 0, 1); // "საქართველო"
keyboard.transcript("საქართველო", 1, 3); // "ⴑⴀⴕⴀⴐⴇⴅⴄⴊⴍ"
```

The `callback` is optional and still supported for older code: it receives the same result, straight away.

| Code | `from` | `to` |
| --- | --- | --- |
| `0` | Latin keys | — |
| `1` | Mkhedruli | Mkhedruli |
| `2` | Asomtavruli | Asomtavruli |
| `3` | Nuskhuri | Nuskhuri |
| `4` | — | Latin keys |

"Latin keys" means the keys from the layout table above, so `saqarTvelo` ↔ საქართველო. Characters with no match (spaces, digits, punctuation) are kept as they are. Invalid arguments throw an error: a `TypeError` for missing or wrongly typed arguments, a `RangeError` for an unknown alphabet code.

### `info()`

Describes the instance:

```js
keyboard.info(); // { title: "Mkhedruli", lang: "ka_mkhedruli", type: 1 }
```

### `disable()`, `enable()` and `destroy()`

Switch the keyboard from your own code, with or without a checkbox:

```js
keyboard.disable(); // keys type Latin letters until enable()
keyboard.enable();  // Georgian again
keyboard.destroy(); // detach from the fields for good, e.g. before removing them
```

`disable()` pauses the keyboard completely, including the <kbd>`</kbd> toggle. With `check: true`, the keyboard types Georgian only while it's enabled *and* the checkbox is ticked. All three return the instance, so they can be chained.

### `on(element, event, handler)`

Adds an event listener with `this` set to the GEOKEY instance. Handy for wiring up a button:

```js
keyboard.on(document.getElementById("convert"), "click", function () {
  output.textContent = this.transcript(input.value, 0, 1);
});
```

## Browser support

Tested in Chrome on desktop and Safari on iOS. It uses only standard browser features, so other current browsers should work too. Android keyboards haven't been tested yet.

## Development

The tests use Node's built-in test runner with [jsdom](https://github.com/jsdom/jsdom) and need Node 22 or newer:

```sh
npm install
npm test
```

The demo page (`index.html`) is styled with [Tailwind CSS](https://tailwindcss.com). After changing the page, its classes or `src/geokey.js`, run the build and commit what it changes:

```sh
npm run build
```

It does two things:

- Rebuilds `demo/styles.css` from the classes used in `index.html`.
- Updates the fingerprints in `index.html` (`styles.css?v=…`, `geokey.js?v=…`). They change whenever a file's content changes, so visitors' browsers fetch the new version instead of reusing a cached one.

CI runs the tests on Node 22, 24 and 26 for every pull request, and fails if `demo/styles.css` or the fingerprints are out of date.

## License

[MIT](LICENSE) © Tornike Nanobashvili

The demo page includes [Noto Sans Georgian](https://github.com/notofonts/georgian), licensed under the [SIL Open Font License](demo/fonts/OFL.txt).

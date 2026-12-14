# Changelog

All notable changes to GEOKEY are listed here. Versions follow [Semantic Versioning](https://semver.org): existing code keeps working within the same major version.

## [2.0.0] - 2026-12-14

A major release because GEOKEY now reports mistakes with errors instead of pop-ups. Code with correct options keeps working unchanged. See [Upgrading from 1.x](https://github.com/nanobash/GEOKEY#upgrading-from-1x).

### Changed (breaking)

- Wrong options and invalid `transcript()` arguments throw an error instead of showing an `alert()` pop-up. The message says what's wrong, for example `GEOKEY: no field found for "message".` Missing or wrongly typed values throw a `TypeError`; an unknown `type` or alphabet code throws a `RangeError`. ([#17])
- A failed setup no longer returns an instance, so `info()` no longer returns `null`. Use `try`/`catch` to detect a failed setup instead. ([#17])
- Invalid `transcript()` arguments throw instead of returning `undefined`. ([#17])

### Project

- The demo's converter suggests `gamarjoba`, keeps long text inside its box, and shows a tick when the result is copied. ([#16])

## [1.1.0] - 2026-12-14

The first update since 2014. Code written for 1.0 keeps working, but the file has moved (see **Moved and removed**).

### Fixed

- Cmd (macOS) and Alt/Option shortcuts are no longer intercepted. Cmd+C, Cmd+V, Cmd+Z and Cmd+A used to type Georgian letters. ([#1])
- Caps Lock is read from the browser instead of counted, so it no longer gets out of step when it was on before the field had focus. Shift with Caps Lock on now gives the lowercase key. ([#1])
- Typing keeps the browser's undo history and fires an `input` event, so frameworks and validators see the text. ([#1])
- `GEOKEY({...})` works without `new`. ([#7])
- `info()` returns `null` after a failed setup instead of throwing. ([#7])
- `transcript()` rejects non-integer codes such as `1.5` with the usual alert instead of crashing. ([#7])
- A field named more than once, for example by ID and by a selector, is attached once. It used to type every letter twice. ([#14])
- Read-only and disabled fields are left alone. GEOKEY used to type into read-only fields, changing text that was meant to be locked. ([#15])

### Added

- `transcript()` returns its result. The callback is now optional and still receives the same value. ([#7])
- `disable()`, `enable()` and `destroy()` methods. ([#7])
- `field` and `chbox` accept an element or a CSS selector as well as an ID. IDs are tried first, so existing code is unaffected. ([#7])
- A `LICENSE` file, and `package.json` with tests that run in CI. ([#3], [#4])

### Changed

- `check: false` no longer requires a `chbox` it never used. ([#7])
- Setup rejects a `field` that isn't a `<textarea>` or a text `<input>` (such as a `<div>`, a checkbox or a number input) with the usual alert. Typing into those used to fail silently. ([#14])

### Moved and removed

- The library moved from `GEOKEY.js` to **`src/geokey.js`**. Update any `<script>` tag or link that points at the old path. ([#3])
- The hand-maintained `GEOKEY_min.js` was removed. It had fallen behind the main file. ([#2])

### Project

- A redesigned demo page with a self-hosted Georgian font, now published from `master`. ([#5])
- The demo opens light, with a remembered dark mode switch, and its buttons show a pointer cursor. ([#11], [#12])
- The demo's stylesheet and script links carry content fingerprints, so visitors get updates straight away instead of a cached mix of old and new files. ([#13])
- A rewritten README with the full keyboard layout and API. ([#6])
- CI tests on Node 22, 24 and 26, with clearer check names. ([#10])

## [1.0.0] - 2014

The first release: a Georgian keyboard for Mkhedruli, Asomtavruli and Nuskhuri, with text conversion between them.

[2.0.0]: https://github.com/nanobash/GEOKEY/releases/tag/v2.0.0
[1.1.0]: https://github.com/nanobash/GEOKEY/releases/tag/v1.1.0
[1.0.0]: https://github.com/nanobash/GEOKEY/tree/64379c5
[#1]: https://github.com/nanobash/GEOKEY/pull/1
[#2]: https://github.com/nanobash/GEOKEY/pull/2
[#3]: https://github.com/nanobash/GEOKEY/pull/3
[#4]: https://github.com/nanobash/GEOKEY/pull/4
[#5]: https://github.com/nanobash/GEOKEY/pull/5
[#6]: https://github.com/nanobash/GEOKEY/pull/6
[#7]: https://github.com/nanobash/GEOKEY/pull/7
[#10]: https://github.com/nanobash/GEOKEY/pull/10
[#11]: https://github.com/nanobash/GEOKEY/pull/11
[#12]: https://github.com/nanobash/GEOKEY/pull/12
[#13]: https://github.com/nanobash/GEOKEY/pull/13
[#14]: https://github.com/nanobash/GEOKEY/pull/14
[#15]: https://github.com/nanobash/GEOKEY/pull/15
[#16]: https://github.com/nanobash/GEOKEY/pull/16
[#17]: https://github.com/nanobash/GEOKEY/pull/17

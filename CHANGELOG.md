# Changelog

All notable changes to GEOKEY are listed here. Versions follow [Semantic Versioning](https://semver.org): existing code keeps working within the same major version.

## [1.1.0] - 2026-12-14

The first update since 2014. Code written for 1.0 keeps working, but the file has moved (see **Moved and removed**).

### Fixed

- Cmd (macOS) and Alt/Option shortcuts are no longer intercepted. Cmd+C, Cmd+V, Cmd+Z and Cmd+A used to type Georgian letters. ([#1])
- Caps Lock is read from the browser instead of counted, so it no longer gets out of step when it was on before the field had focus. Shift with Caps Lock on now gives the lowercase key. ([#1])
- Typing keeps the browser's undo history and fires an `input` event, so frameworks and validators see the text. ([#1])
- `GEOKEY({...})` works without `new`. ([#7])
- `info()` returns `null` after a failed setup instead of throwing. ([#7])
- `transcript()` rejects non-integer codes such as `1.5` with the usual alert instead of crashing. ([#7])

### Added

- `transcript()` returns its result. The callback is now optional and still receives the same value. ([#7])
- `disable()`, `enable()` and `destroy()` methods. ([#7])
- `field` and `chbox` accept an element or a CSS selector as well as an ID. IDs are tried first, so existing code is unaffected. ([#7])
- A `LICENSE` file, and `package.json` with tests that run in CI. ([#3], [#4])

### Changed

- `check: false` no longer requires a `chbox` it never used. ([#7])

### Moved and removed

- The library moved from `GEOKEY.js` to **`src/geokey.js`**. Update any `<script>` tag or link that points at the old path. ([#3])
- The hand-maintained `GEOKEY_min.js` was removed. It had fallen behind the main file. ([#2])

### Project

- A redesigned demo page with a self-hosted Georgian font, now published from `master`. ([#5])
- A rewritten README with the full keyboard layout and API. ([#6])

## [1.0.0] - 2014

The first release: a Georgian keyboard for Mkhedruli, Asomtavruli and Nuskhuri, with text conversion between them.

[1.1.0]: https://github.com/nanobash/GEOKEY/releases/tag/v1.1.0
[1.0.0]: https://github.com/nanobash/GEOKEY/tree/64379c5
[#1]: https://github.com/nanobash/GEOKEY/pull/1
[#2]: https://github.com/nanobash/GEOKEY/pull/2
[#3]: https://github.com/nanobash/GEOKEY/pull/3
[#4]: https://github.com/nanobash/GEOKEY/pull/4
[#5]: https://github.com/nanobash/GEOKEY/pull/5
[#6]: https://github.com/nanobash/GEOKEY/pull/6
[#7]: https://github.com/nanobash/GEOKEY/pull/7

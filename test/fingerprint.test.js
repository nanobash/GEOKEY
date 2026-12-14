"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { ASSETS, fingerprint, stamp, page } = require("../scripts/fingerprint");

test("index.html links each asset with its current fingerprint", () => {
	const html = fs.readFileSync(page, "utf8");

	for (const file of ASSETS) {
		assert.ok(
			html.includes(`./${file}?v=${fingerprint(file)}`),
			`./${file} has an outdated fingerprint. Run: npm run build`
		);
	}
});

test("stamp() adds, updates and keeps fingerprints", () => {
	const css = fingerprint("demo/styles.css");
	const js = fingerprint("src/geokey.js");
	const plain = '<link href="./demo/styles.css"><script src="./src/geokey.js"></script>';
	const stale = '<link href="./demo/styles.css?v=00000000"><script src="./src/geokey.js?v=1"></script>';
	const fresh = `<link href="./demo/styles.css?v=${css}"><script src="./src/geokey.js?v=${js}"></script>`;

	assert.equal(stamp(plain), fresh);
	assert.equal(stamp(stale), fresh);
	assert.equal(stamp(fresh), fresh);
});

test("stamp() fails loudly when a link is missing", () => {
	assert.throws(() => stamp('<script src="./src/geokey.js"></script>'), /demo\/styles\.css/);
});

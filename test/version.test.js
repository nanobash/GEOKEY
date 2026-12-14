"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const { version } = require(path.join(root, "package.json"));

test("the version in src/geokey.js matches package.json", () => {
	const source = fs.readFileSync(path.join(root, "src", "geokey.js"), "utf8");
	const header = /Georgian Keyboard (\d+\.\d+\.\d+)/.exec(source);

	assert.ok(header, "the header comment should name the version");
	assert.equal(header[1], version);
});

test("CHANGELOG.md has an entry for the current version", () => {
	const changelog = fs.readFileSync(path.join(root, "CHANGELOG.md"), "utf8");

	assert.match(changelog, new RegExp(`^## \\[${version.replace(/\./g, "\\.")}\\]`, "m"));
});

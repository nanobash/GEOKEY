"use strict";

// Adds a content fingerprint to the demo's asset links in index.html, e.g.
// ./demo/styles.css?v=3f9a2c1b. When a file changes, so does its link, and
// browsers download the new version instead of reusing a cached copy.
//
// Run with: npm run fingerprint (npm run build does it after building the CSS)

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const page = path.join(root, "index.html");
const ASSETS = ["demo/styles.css", "src/geokey.js"];

// The first 8 hex characters of the file's SHA-256. Line endings are
// normalized, so a Windows checkout gives the same result.
function fingerprint(file) {
	const text = fs.readFileSync(path.join(root, file), "utf8").replace(/\r\n/g, "\n");
	return crypto.createHash("sha256").update(text).digest("hex").slice(0, 8);
}

function link(file) {
	const escaped = file.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	return new RegExp(`(["']\\./${escaped})(\\?v=[0-9a-f]*)?(["'])`, "g");
}

// Returns the HTML with every asset link carrying its current fingerprint.
function stamp(html) {
	for (const file of ASSETS) {
		if (!link(file).test(html)) {
			throw new Error(`index.html has no link to ./${file}`);
		}
		html = html.replace(link(file), `$1?v=${fingerprint(file)}$3`);
	}
	return html;
}

module.exports = { ASSETS, fingerprint, stamp, page };

if (require.main === module) {
	const before = fs.readFileSync(page, "utf8");
	const after = stamp(before);

	if (after === before) {
		console.log("Fingerprints in index.html are up to date.");
	} else {
		fs.writeFileSync(page, after);
		console.log("Updated fingerprints in index.html.");
	}
}

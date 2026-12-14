"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { JSDOM, VirtualConsole } = require("jsdom");

const source = fs.readFileSync(path.join(__dirname, "..", "src", "geokey.js"), "utf8");

// Builds a page with the given HTML and loads geokey.js into it. Alerts are
// recorded so tests can check that GEOKEY never shows one.
function setup(html = "") {
	const dom = new JSDOM(`<!DOCTYPE html><body>${html}</body>`, {
		runScripts: "outside-only",
		virtualConsole: new VirtualConsole()
	});
	const { window } = dom;
	const alerts = [];

	window.alert = (message) => alerts.push(message);
	window.eval(source);

	return { window, document: window.document, GEOKEY: window.GEOKEY, alerts };
}

// Fires a keydown for a key code (65 = A ... 90 = Z) and reports whether GEOKEY took it over.
function press(window, element, keyCode, modifiers = {}) {
	const event = new window.KeyboardEvent("keydown", {
		bubbles: true,
		cancelable: true,
		keyCode,
		which: keyCode,
		...modifiers
	});

	element.dispatchEvent(event);

	return event.defaultPrevented;
}

// Presses the keys for a string of Latin letters; uppercase letters are sent with Shift.
function type(window, element, text) {
	for (const ch of text) {
		const upper = ch !== ch.toLowerCase();
		press(window, element, ch.toUpperCase().charCodeAt(0), { shiftKey: upper });
	}
}

// Runs transcript() and returns what it passed to its callback.
function transcript(instance, text, from, to) {
	let result;
	instance.transcript(text, from, to, (value) => { result = value; });
	return result;
}

module.exports = { setup, press, type, transcript };

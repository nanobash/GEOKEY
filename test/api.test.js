"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { setup, press, type } = require("./helpers");

const KEY_A = 65, BACKTICK = 192;

function page() {
	const env = setup('<input type="checkbox" id="box" checked><textarea id="field" class="ka"></textarea><input id="title" class="ka">');
	env.field = env.document.getElementById("field");
	env.title = env.document.getElementById("title");
	env.box = env.document.getElementById("box");
	return env;
}

test("works without new", () => {
	const { window, GEOKEY, field, alerts } = page();
	const keyboard = GEOKEY({ check: null, field: "field", type: 1 });

	assert.ok(keyboard instanceof GEOKEY);
	type(window, field, "a");
	assert.equal(field.value, "ა");
	assert.equal(alerts.length, 0);
});

test("a failed setup throws and attaches nothing", () => {
	const { window, GEOKEY, field } = page();

	// The field is valid, but the type is not: nothing may be half attached.
	assert.throws(() => new GEOKEY({ check: null, field: "field", type: 9 }), { name: "RangeError" });
	assert.throws(() => GEOKEY({ check: null, field: "field", type: 9 }), { name: "RangeError" }, "without new too");
	assert.equal(press(window, field, KEY_A), false);
	assert.equal(field.value, "");
});

test("disable() pauses the keyboard and enable() resumes it", () => {
	const { window, GEOKEY, field, box } = page();
	const keyboard = new GEOKEY({ check: true, chbox: "box", field: "field", type: 1 });

	assert.equal(keyboard.disable(), keyboard, "returns the instance");
	assert.equal(press(window, field, KEY_A), false);
	assert.equal(press(window, field, BACKTICK), false, "backtick is ignored too");
	assert.equal(box.checked, true);
	assert.equal(field.value, "");

	assert.equal(keyboard.enable(), keyboard);
	type(window, field, "a");
	assert.equal(field.value, "ა");
});

test("destroy() removes the keyboard for good", () => {
	const { window, GEOKEY, field } = page();
	const keyboard = new GEOKEY({ check: null, field: "field", type: 1 });

	assert.equal(keyboard.destroy(), keyboard);
	assert.equal(press(window, field, KEY_A), false);

	keyboard.enable();
	assert.equal(press(window, field, KEY_A), false, "enable() can't bring it back");
	assert.equal(field.value, "");
});

test("field accepts an element", () => {
	const { window, GEOKEY, field, alerts } = page();
	new GEOKEY({ check: null, field, type: 1 });

	type(window, field, "a");
	assert.equal(field.value, "ა");
	assert.equal(alerts.length, 0);
});

test("field accepts a CSS selector and uses every match", () => {
	const { window, GEOKEY, field, title } = page();
	new GEOKEY({ check: null, field: ".ka", type: 1 });

	type(window, field, "a");
	type(window, title, "b");
	assert.equal(field.value, "ა");
	assert.equal(title.value, "ბ");
});

test("field arrays can mix IDs, elements and selectors", () => {
	const { window, GEOKEY, document, field, title } = page();
	document.body.insertAdjacentHTML("beforeend", '<textarea name="notes"></textarea>');
	const notes = document.querySelector("[name=notes]");
	new GEOKEY({ check: null, field: ["field", title, "[name=notes]"], type: 1 });

	for (const element of [field, title, notes]) {
		type(window, element, "a");
		assert.equal(element.value, "ა");
	}
});

test("an ID wins over a selector with the same text", () => {
	const { window, GEOKEY, document } = page();
	document.body.insertAdjacentHTML("beforeend", '<textarea id="textarea"></textarea><textarea></textarea>');
	const [byId, other] = document.querySelectorAll("textarea:not(.ka)");
	new GEOKEY({ check: null, field: "textarea", type: 1 });

	type(window, byId, "a");
	type(window, other, "a");
	assert.equal(byId.value, "ა");
	assert.equal(other.value, "", "the other textarea is untouched");
});

test("chbox accepts an element", () => {
	const { window, GEOKEY, field, box } = page();
	new GEOKEY({ check: true, chbox: box, field: "field", type: 1 });

	box.checked = false;
	assert.equal(press(window, field, KEY_A), false);
	box.checked = true;
	type(window, field, "a");
	assert.equal(field.value, "ა");
});

test("check: false no longer needs a chbox", () => {
	const { window, GEOKEY, field, alerts } = page();
	new GEOKEY({ check: false, field: "field", type: 1 });

	type(window, field, "a");
	assert.equal(field.value, "ა");
	assert.equal(alerts.length, 0);
});

test("rejects fields and selectors that match nothing", () => {
	const cases = [
		[".nothing", /no field found for ".nothing"/],
		["", /no field found for ""/],
		[[], /"field" is an empty list/],
		[["field", "missing"], /no field found for "missing"/],
		["[[bad selector", /no field found for "\[\[bad selector"/],
		[42, /no field found for 42/]
	];

	for (const [field, message] of cases) {
		const { GEOKEY, alerts } = page();
		assert.throws(() => new GEOKEY({ check: null, field, type: 1 }), { name: "TypeError", message }, JSON.stringify(field));
		assert.equal(alerts.length, 0, JSON.stringify(field));
	}
});

test("a field named twice is attached once", () => {
	const { window, GEOKEY, field } = page();
	new GEOKEY({ check: null, field: ["field", ".ka", field], type: 1 });

	type(window, field, "a");
	assert.equal(field.value, "ა", "one letter per key, not two");
});

test("accepts textareas and text-like inputs", () => {
	for (const html of ['<textarea id="f"></textarea>', '<input id="f">', '<input id="f" type="text">', '<input id="f" type="search">', '<input id="f" type="URL">', '<input id="f" type="tel">']) {
		const { window, document, GEOKEY, alerts } = setup(html);
		new GEOKEY({ check: null, field: "f", type: 1 });
		const f = document.getElementById("f");
		f.focus();
		type(window, f, "a");
		assert.equal(alerts.length, 0, html);
		assert.equal(f.value, "ა", html);
	}
});

test("accepts email and password inputs, as before", () => {
	for (const html of ['<input id="f" type="email">', '<input id="f" type="password">']) {
		const { GEOKEY, alerts } = setup(html);
		const keyboard = new GEOKEY({ check: null, field: "f", type: 1 });
		assert.equal(alerts.length, 0, html);
		assert.notEqual(keyboard.info(), null, html);
	}
});

test("rejects elements that aren't text fields", () => {
	const cases = [
		['<div id="f"></div>', "<div>"],
		['<input id="f" type="checkbox">', '<input type="checkbox">'],
		['<input id="f" type="number">', '<input type="number">'],
		['<input id="f" type="date">', '<input type="date">'],
		['<select id="f"></select>', "<select>"],
		['<button id="f"></button>', "<button>"]
	];

	for (const [html, tag] of cases) {
		const { GEOKEY, alerts } = setup(html);
		assert.throws(() => new GEOKEY({ check: null, field: "f", type: 1 }), { name: "TypeError", message: `GEOKEY: "f" matches ${tag}. Each field must be a <textarea> or a text <input>.` }, html);
		assert.equal(alerts.length, 0, html);
	}
});

test("a selector that also matches a non-text element is rejected", () => {
	const { GEOKEY, document, alerts } = page();
	document.body.insertAdjacentHTML("beforeend", '<div class="ka"></div>');

	assert.throws(() => new GEOKEY({ check: null, field: ".ka", type: 1 }), { name: "TypeError", message: /"\.ka" matches <div>/ });
	assert.equal(alerts.length, 0);
});

test("leaves read-only and disabled fields alone", () => {
	for (const attr of ["readonly", "disabled"]) {
		const { window, document, GEOKEY } = setup(`<input type="checkbox" id="box" checked><textarea id="f" ${attr}>locked</textarea>`);
		new GEOKEY({ check: true, chbox: "box", field: "f", type: 1 });
		const f = document.getElementById("f");

		assert.equal(press(window, f, KEY_A), false, `${attr}: key not taken over`);
		assert.equal(press(window, f, BACKTICK), false, `${attr}: backtick not taken over`);
		assert.equal(f.value, "locked", attr);
		assert.equal(document.getElementById("box").checked, true, `${attr}: checkbox untouched`);
	}
});

test("a field locked or unlocked after setup is handled", () => {
	const { window, GEOKEY, field } = page();
	new GEOKEY({ check: null, field: "field", type: 1 });

	field.readOnly = true;
	assert.equal(press(window, field, KEY_A), false);
	assert.equal(field.value, "");

	field.readOnly = false;
	type(window, field, "a");
	assert.equal(field.value, "ა");
});

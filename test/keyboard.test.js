"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { setup, press, type } = require("./helpers");

const KEY_C = 67, KEY_T = 84, BACKTICK = 192;

function page(type = 1, check = true) {
	const env = setup('<input type="checkbox" id="box" checked><textarea id="field"></textarea>');
	env.instance = new env.GEOKEY({ check, chbox: "box", field: "field", type });
	env.field = env.document.getElementById("field");
	env.box = env.document.getElementById("box");
	env.field.focus();
	return env;
}

test("types Mkhedruli with the standard Georgian layout", () => {
	const { window, field } = page(1);
	type(window, field, "gamarjoba");
	assert.equal(field.value, "გამარჯობა");
});

test("Shift picks the second letter on a key", () => {
	const { window, field } = page(1);
	type(window, field, "TWSCRJZ");
	assert.equal(field.value, "თჭშჩღჟძ");
});

test("types Asomtavruli and Nuskhuri", () => {
	const aso = page(2);
	type(aso.window, aso.field, "abg");
	assert.equal(aso.field.value, "ႠႡႢ");

	const nus = page(3);
	type(nus.window, nus.field, "abg");
	assert.equal(nus.field.value, "ⴀⴁⴂ");
});

test("Caps Lock works like Shift, and Shift inverts it", () => {
	const { window, field } = page(1);
	press(window, field, KEY_T, { modifierCapsLock: true });
	press(window, field, KEY_T, { modifierCapsLock: true, shiftKey: true });
	press(window, field, KEY_T, { shiftKey: true });
	press(window, field, KEY_T);
	assert.equal(field.value, "თტთტ");
});

test("leaves Ctrl, Cmd and Alt shortcuts alone", () => {
	const { window, field } = page(1);
	field.value = "ტექსტი";
	for (const modifier of ["ctrlKey", "metaKey", "altKey"]) {
		assert.equal(press(window, field, KEY_C, { [modifier]: true }), false, modifier);
	}
	assert.equal(field.value, "ტექსტი");
});

test("leaves keys without a Georgian letter alone", () => {
	const { window, field } = page(1);
	assert.equal(press(window, field, "B".charCodeAt(0), { shiftKey: true }), false);
	assert.equal(press(window, field, 49), false); // the 1 key
	assert.equal(field.value, "");
});

test("inserts at the cursor and replaces the selection", () => {
	const { window, field } = page(1);
	field.value = "ააა";
	field.setSelectionRange(1, 2);
	press(window, field, "B".charCodeAt(0));
	assert.equal(field.value, "აბა");
	assert.equal(field.selectionStart, 2);
});

test("fires an input event for each letter", () => {
	const { window, field } = page(1);
	let inputs = 0;
	field.addEventListener("input", () => inputs++);
	type(window, field, "abc");
	assert.equal(inputs, 3);
});

test("an unticked checkbox turns the keyboard off", () => {
	const { window, field, box } = page(1);
	box.checked = false;
	assert.equal(press(window, field, "A".charCodeAt(0)), false);
	assert.equal(field.value, "");
});

test("the backtick key toggles the checkbox", () => {
	const { window, field, box } = page(1);
	assert.equal(press(window, field, BACKTICK), true);
	assert.equal(box.checked, false);
	press(window, field, BACKTICK);
	assert.equal(box.checked, true);
});

test("check: false keeps the keyboard on regardless of the checkbox", () => {
	const { window, field, box } = page(1, false);
	box.checked = false;
	type(window, field, "a");
	assert.equal(field.value, "ა");
	assert.equal(press(window, field, BACKTICK), false);
});

test("one instance can drive several fields", () => {
	const { window, document, GEOKEY } = setup('<textarea id="one"></textarea><textarea id="two"></textarea>');
	new GEOKEY({ check: null, field: ["one", "two"], type: 1 });
	const one = document.getElementById("one");
	const two = document.getElementById("two");
	type(window, one, "a");
	type(window, two, "b");
	assert.equal(one.value, "ა");
	assert.equal(two.value, "ბ");
});

test("info() describes the instance", () => {
	const { instance } = page(2);
	assert.deepEqual({ ...instance.info() }, { title: "Asomtavruli", lang: "ka_asomtavruli", type: 2 });
});

test("rejects bad configuration with an alert", () => {
	const cases = [
		{ check: true, chbox: "box", field: "missing", type: 1 },
		{ check: true, chbox: "missing", field: "field", type: 1 },
		{ check: true, chbox: "box", field: "field", type: 4 },
		{ check: "yes", chbox: "box", field: "field", type: 1 },
		{ field: "field", type: 1 }
	];

	for (const config of cases) {
		const { GEOKEY, alerts } = setup('<input type="checkbox" id="box"><textarea id="field"></textarea>');
		new GEOKEY(config);
		assert.equal(alerts.length, 1, JSON.stringify(config));
	}
});

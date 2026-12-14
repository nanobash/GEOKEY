"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { setup, transcript } = require("./helpers");

const LATIN = 0, MKHEDRULI = 1, ASOMTAVRULI = 2, NUSKHURI = 3, TO_LATIN = 4;

function instance() {
	const { GEOKEY, alerts } = setup('<textarea id="field"></textarea>');
	const geokey = new GEOKEY({ check: null, field: "field", type: 1 });
	return { geokey, alerts };
}

test("Latin to each Georgian alphabet", () => {
	const { geokey } = instance();
	assert.equal(transcript(geokey, "gamarjoba", LATIN, MKHEDRULI), "გამარჯობა");
	assert.equal(transcript(geokey, "gamarjoba", LATIN, ASOMTAVRULI), "ႢႠႫႠႰႿႭႡႠ");
	assert.equal(transcript(geokey, "gamarjoba", LATIN, NUSKHURI), "ⴂⴀⴋⴀⴐⴟⴍⴁⴀ");
});

test("between Georgian alphabets, both ways", () => {
	const { geokey } = instance();
	const mkhedruli = "საქართველო";
	const asomtavruli = transcript(geokey, mkhedruli, MKHEDRULI, ASOMTAVRULI);
	const nuskhuri = transcript(geokey, asomtavruli, ASOMTAVRULI, NUSKHURI);

	assert.equal(asomtavruli, "ႱႠႵႠႰႧႥႤႪႭ");
	assert.equal(nuskhuri, "ⴑⴀⴕⴀⴐⴇⴅⴄⴊⴍ");
	assert.equal(transcript(geokey, nuskhuri, NUSKHURI, MKHEDRULI), mkhedruli);
});

test("back to Latin keys", () => {
	const { geokey } = instance();
	assert.equal(transcript(geokey, "გამარჯობა", MKHEDRULI, TO_LATIN), "gamarjoba");
	assert.equal(transcript(geokey, "თბილისი", MKHEDRULI, TO_LATIN), "Tbilisi");
	assert.equal(transcript(geokey, "ႢႠႫႠႰႿႭႡႠ", ASOMTAVRULI, TO_LATIN), "gamarjoba");
});

test("keeps spaces, digits and punctuation", () => {
	const { geokey } = instance();
	assert.equal(transcript(geokey, "gamarjoba, 2026!", LATIN, MKHEDRULI), "გამარჯობა, 2026!");
});

test("an empty string stays empty", () => {
	const { geokey } = instance();
	assert.equal(transcript(geokey, "", LATIN, MKHEDRULI), "");
});

test("rejects bad arguments with an error and no callback", () => {
	const { geokey, alerts } = instance();
	let called = false;
	const done = () => { called = true; };
	const cases = [
		[() => geokey.transcript("text", 5, MKHEDRULI, done), "RangeError"],
		[() => geokey.transcript("text", LATIN, 0, done), "RangeError"],
		[() => geokey.transcript("text", LATIN, 1.5, done), "RangeError"],
		[() => geokey.transcript("text", "0", MKHEDRULI, done), "RangeError"],
		[() => geokey.transcript(42, LATIN, MKHEDRULI, done), "TypeError"],
		[() => geokey.transcript("text", LATIN), "TypeError"],
		[() => geokey.transcript("text", LATIN, MKHEDRULI, "not a function"), "TypeError"]
	];

	for (const [call, name] of cases) {
		assert.throws(call, { name, message: /^GEOKEY: transcript/ }, call.toString());
	}

	assert.equal(called, false);
	assert.equal(alerts.length, 0);
});

test("returns the result, with or without a callback", () => {
	const { geokey, alerts } = instance();
	let fromCallback;

	assert.equal(geokey.transcript("gamarjoba", LATIN, MKHEDRULI), "გამარჯობა");
	assert.equal(geokey.transcript("gamarjoba", LATIN, NUSKHURI, (value) => { fromCallback = value; }), "ⴂⴀⴋⴀⴐⴟⴍⴁⴀ");
	assert.equal(fromCallback, "ⴂⴀⴋⴀⴐⴟⴍⴁⴀ");
	assert.equal(alerts.length, 0);
});

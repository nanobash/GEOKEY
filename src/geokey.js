/*
 * Georgian Keyboard 2.0.0 ( 1 Mkhedruli , 2 Asomtavruli , 3 Nuskhuri )
 *
 * The MIT License (MIT)
 *
 * Copyright (c) 2014 Tornike Nanobashvili
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 *
 */

;(function() {
	"use strict";

	var GEOKEY = window.GEOKEY = function(object) {

		// Works with or without "new".
		if (!(this instanceof GEOKEY)) {
			return new GEOKEY(object);
		}

		var _this = this, check = null, box = null, fields = [], listeners = [], enabled = false, type = null, chars = {
			1 : {
				"title" : "Mkhedruli",
				"lang" : "ka_mkhedruli",
				"alphabet" : ["a", "b", "g", "d", "e", "v", "z", "T", "i", "k", "l", "m", "n", "o", "p", "J", "r", "s", "t", "u", "f", "q", "R", "y", "S", "C", "c", "Z", "w", "W", "x", "j", "h", "E", "I", "V", "Q", "O", "F", "Y", "U", "G", "A", "P", "N"],
				"level" : 4304
			},
			2 : {
				"title" : "Asomtavruli",
				"lang" : "ka_asomtavruli",
				"alphabet" : ["a", "b", "g", "d", "e", "v", "z", "T", "i", "k", "l", "m", "n", "o", "p", "J", "r", "s", "t", "u", "f", "q", "R", "y", "S", "C", "c", "Z", "w", "W", "x", "j", "h", "E", "I", "V", "Q", "O"],
				"level" : 4256
			},
			3 : {
				"title" : "Nuskhuri",
				"lang" : "ka_nuskhuri",
				"alphabet" : ["a", "b", "g", "d", "e", "v", "z", "T", "i", "k", "l", "m", "n", "o", "p", "J", "r", "s", "t", "u", "f", "q", "R", "y", "S", "C", "c", "Z", "w", "W", "x", "j", "h", "E", "I", "V", "Q", "O"],
				"level" : 11520
			},
			4 : function(n) {
				var arr = [];
				for (var i = 0; i < 38; i++) {
					arr.push(String.fromCharCode(chars[n]["level"] + i));
				}
				return arr;
			}
		};

		function bind(context, fn) {
			return function() {
				return fn.apply(context, arguments);
			};
		}

		function listen(elem, name, handler) {
			if (elem.addEventListener) {
				elem.addEventListener(name, handler, false);
			} else {
				elem.attachEvent("on" + name, handler);
			}
		}

		function unlisten(elem, name, handler) {
			if (elem.removeEventListener) {
				elem.removeEventListener(name, handler, false);
			} else {
				elem.detachEvent("on" + name, handler);
			}
		}

		// Input types that hold free text. Others (checkbox, number, date, ...)
		// can't take Georgian letters.
		var TEXT_INPUTS = ["text", "search", "url", "tel", "email", "password"];

		function isTextField(elem) {
			var tag = elem.tagName.toLowerCase();

			if (tag === "textarea") {
				return true;
			}

			return tag === "input" && TEXT_INPUTS.indexOf((elem.type || "text").toLowerCase()) !== -1;
		}

		// Finds elements from an element, an ID or a CSS selector (IDs are tried first).
		function resolve(target) {
			var found;

			if (target && target.nodeType === 1) {
				return [target];
			}

			if (_this.type(target) !== "string" || target === "") {
				return [];
			}

			found = document.getElementById(target);
			if (found !== null) {
				return [found];
			}

			try {
				return Array.prototype.slice.call(document.querySelectorAll(target));
			} catch (err) {
				return [];
			}
		}

		function isWhole(n) {
			return _this.type(n) === "number" && Math.floor(n) === n;
		}

		function transcriptCore(text, from, to) {
			var result = "", index = 0, i;

			if (to === 4) {
				from = (_this.type(chars[from]) === "undefined") ? 1 : from;

				for (i = 0; i < text.length; i++) {
					var ch = chars[from]["alphabet"][text[i].charCodeAt(0) - chars[from]["level"]];
					result += (_this.type(ch) !== "undefined" ) ? ch : text[i];
				}

				return result;
			}

			for (i = 0; i < text.length; i++) {
				index = (from !== 0) ? chars[4](from).indexOf(text[i]) : chars[to]["alphabet"].indexOf(text[i]);

				result += (index === -1) ? text[i] : String.fromCharCode(chars[to]["level"] + index);
			}

			return result;
		}


		this.type = function() {
			return /^.\w+\s(\w+).$/.exec(Object.prototype.toString.call(arguments[0]))[1].toLowerCase();
		};

		// Converts text between alphabets and returns it. The callback is optional
		// and kept for compatibility: it receives the same result.
		this.transcript = function(text, from, to, fn) {
			var result;

			if (arguments.length < 3 || arguments.length > 4 || this.type(text) !== "string" || (arguments.length === 4 && this.type(fn) !== "function")) {
				throw new TypeError("GEOKEY: transcript(text, from, to[, callback]) needs a string and two alphabet codes; the callback is optional and must be a function.");
			}

			if (!isWhole(from) || from < 0 || from > 3 || !isWhole(to) || to < 1 || to > 4) {
				throw new RangeError("GEOKEY: transcript() converts from 0-3 to 1-4 (0 and 4: Latin keys, 1: Mkhedruli, 2: Asomtavruli, 3: Nuskhuri).");
			}

			result = transcriptCore(text, from, to);

			if (fn) {
				fn.call(_this, result);
			}

			return result;
		};

		this.on = function(elem, type, fn) {
			listen(elem, type, bind(this, fn));
		};

		// Describes the instance.
		this.info = function() {
			return {
				"title" : chars[type]["title"],
				"lang" : chars[type]["lang"],
				"type" : type
			};
		};

		// Turns the keyboard back on after disable(). Does nothing after destroy().
		this.enable = function() {
			if (listeners.length > 0) {
				enabled = true;
			}
			return this;
		};

		// Pauses the keyboard: keys type normally until enable() is called.
		this.disable = function() {
			enabled = false;
			return this;
		};

		// Removes the keyboard from its fields for good.
		this.destroy = function() {
			for (var i = 0; i < listeners.length; i++) {
				unlisten(listeners[i].elem, "keydown", listeners[i].handler);
			}
			listeners = [];
			enabled = false;
			return this;
		};

		// Names an option's value in an error message.
		function describe(target) {
			return (_this.type(target) === "string") ? "\"" + target + "\"" : String(target);
		}

		function assemble(object) {
			var targets, found, i, j;

			if (_this.type(object) !== "object" || !object.hasOwnProperty("check") || !object.hasOwnProperty("field") || !object.hasOwnProperty("type")) {
				throw new TypeError("GEOKEY: options must be an object with \"check\", \"field\" and \"type\", plus \"chbox\" when check is true.");
			}

			if (object.check !== true && object.check !== false && object.check !== null) {
				throw new TypeError("GEOKEY: \"check\" must be true, false or null.");
			}

			check = object.check;

			// Only check: true uses a checkbox; false and null are always on.
			if (check === true) {
				box = resolve(object.chbox)[0] || null;

				if (box === null) {
					throw new TypeError("GEOKEY: no checkbox found for \"chbox\" " + describe(object.chbox) + ". It's needed when check is true.");
				}
			}

			targets = (_this.type(object.field) === "array") ? object.field : [object.field];

			if (targets.length === 0) {
				throw new TypeError("GEOKEY: \"field\" is an empty list.");
			}

			for (i = 0; i < targets.length; i++) {
				found = resolve(targets[i]);

				if (found.length === 0) {
					throw new TypeError("GEOKEY: no field found for " + describe(targets[i]) + ".");
				}

				for (j = 0; j < found.length; j++) {
					if (!isTextField(found[j])) {
						throw new TypeError("GEOKEY: " + describe(targets[i]) + " matches <" + found[j].tagName.toLowerCase() + (found[j].tagName.toLowerCase() === "input" ? " type=\"" + found[j].type + "\"" : "") + ">. Each field must be a <textarea> or a text <input>.");
					}

					// The same field can be named twice (e.g. by ID and by selector);
					// attach once, or every letter would be typed twice.
					if (fields.indexOf(found[j]) === -1) {
						fields.push(found[j]);
					}
				}
			}

			if (object.type !== 1 && object.type !== 2 && object.type !== 3) {
				throw new RangeError("GEOKEY: \"type\" must be 1 (Mkhedruli), 2 (Asomtavruli) or 3 (Nuskhuri), not " + describe(object.type) + ".");
			}

			type = object.type;
		}

		function keyNum(e) {
			e = e || window.event;
			return e.which || e.keyCode;
		}

		function frameInto(char, elem) {
			var pos = 0, event;

			elem.focus();

			// Native insertion keeps the browser's undo history (Ctrl/Cmd+Z)
			// and fires the "input" event on its own.
			if (document.queryCommandSupported && document.queryCommandSupported("insertText") && document.execCommand("insertText", false, char)) {
				return;
			}

			if (elem.selectionStart) {
				pos = elem.selectionStart;
			}

			elem.value = elem.value.substr(0, pos) + char + elem.value.substr(elem.selectionEnd);

			elem.setSelectionRange(pos + char.length, pos + char.length);

			// Let listeners (frameworks, validators) know the value changed.
			if (typeof Event === "function") {
				event = new Event("input", { bubbles: true });
			} else {
				event = document.createEvent("Event");
				event.initEvent("input", true, false);
			}
			elem.dispatchEvent(event);
		}

		function execute() {
			var capsLock = false;

			for (var i = 0; i < fields.length; i++) (function(elem) {
				var handler = bind(_this, function(e) {
					var key = keyNum(e), origin = String.fromCharCode(key), index = 0, shift = !!e.shiftKey, caps;

					if (!enabled) {
						return;
					}

					// Leave locked fields alone. Checked on every key, because a field
					// can become read-only or disabled after setup.
					if (elem.readOnly || elem.disabled) {
						return;
					}

					// Leave keyboard shortcuts alone: Ctrl (Windows/Linux), Cmd (macOS), Alt/Option.
					if (e.ctrlKey || e.metaKey || e.altKey) {
						return;
					}

					if (key === 20) {
						capsLock = !capsLock;
					}

					// Read the real Caps Lock state when the browser can tell us;
					// counting key presses breaks if Caps Lock was on before focus.
					caps = e.getModifierState ? e.getModifierState("CapsLock") : capsLock;

					if (key === 192 && check) {
						e.preventDefault();
						box.checked = !box.checked;
					}

					if (check && !box.checked) {
						return;
					}

					// Shift inverts Caps Lock, like a normal keyboard.
					origin = (shift !== caps) ? origin.toUpperCase() : origin.toLowerCase();

					index = chars[type]["alphabet"].indexOf(origin);

					if (index === -1) {
						return;
					}

					if (key >= 65 && key <= 90) {
						e.preventDefault();
						frameInto(String.fromCharCode(chars[type]["level"] + index), elem);
					}
				});

				listen(elem, "keydown", handler);
				listeners.push({ "elem" : elem, "handler" : handler });
			})(fields[i]);

			enabled = true;
		}

		// Throws if the options are wrong, before anything is attached.
		assemble(object);
		execute();
	};
})();

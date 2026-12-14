GEOKEY JavaScript Framework
===========================

Full Georgian Keyboard ( მხედრული/Mkhedruli, ასომთავრული/Asomtavruli, ნუსხური/Nuskhuri )
-------------------------------------------------------------------------------------

<b>Framework Supports All Georgian Alphabets From Ancient Times.</b>

<b>In Modern Alphabet(Mkhedruli) Ancient Characters Are Included.</b>

<b>Besides Writing With Desired Alphabet, Text Conversion Is Supported As Well. Enjoy ...</b>

<a href="//nanobash.github.io/GEOKEY/">Demonstration</a>

Georgian Keyboard 1.0 Instructions
----------------------------------

Terms Of Initialization
	
	Four Parameters Required
		check: true/false/null NOTE*: true => chbox field is neccessary and it's functional , false => chbox field is neccessary but not it isn't functional, null => chbox isn't neccessary and it isn't functional 
		chbox: Checkbox ID
		field: Filed ID
		type : 1 Mkhedruli, 2 Asomtavruli, 3 Nuskhuri
	
	Functions On Instances
		on(element,event,handler)
		transcript(text,from,to,handler) NOTE*: from parameter must be 0/1/2/3/4, to parameter must be 1/2/3
		type() NOTE*: Returns type of an parameter
		info() NOTE*: Returns basic information on instance
	
	NOTE*: Argument Must Be An Object As Is Shown Below
	
	For Example:
		new GEOKEY({"check" : true , "chbox" : "a" , "field" : "a_txt" , "type" : 1});
		
	For multiple forms:
		new GEOKEY({"check" : true , "chbox" : "a" , "field" : ["a_txt", "b_txt"] , "type" : 1});

Running the tests
-----------------

The tests use Node's built-in test runner with [jsdom](https://github.com/jsdom/jsdom) and need Node 22 or newer.

	npm install
	npm test

CI runs them on every pull request.

Demo page styles
----------------

The demo (`index.html`) is styled with [Tailwind CSS](https://tailwindcss.com). After changing its classes, rebuild the stylesheet and commit `demo/styles.css`:

	npm run build:css

CI fails if `demo/styles.css` doesn't match `index.html`.

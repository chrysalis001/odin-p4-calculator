// selector, keypad
const clearAllKey = document.querySelector("#clearAll");
const clearKey = document.querySelector("#clear");
const backspaceKey = document.querySelector("#backspace");
const minusKey = document.querySelector("#minus");
const decimalKey = document.querySelector("#decimal");

const operations = {divide: document.querySelector("#divide"),
				  multiply: document.querySelector("#multiply"),
				  subtract: document.querySelector("#subtract"),
				  add: document.querySelector("#add"),
				  equal: document.querySelector("#equal")}

const numbers = {nine: document.querySelector("#nine"),
				 eight: document.querySelector("#eight"),
				 seven: document.querySelector("#seven"),
				 six: document.querySelector("#six"),
				 five: document.querySelector("#five"),
				 four: document.querySelector("#four"),
				 three: document.querySelector("#three"),
				 two: document.querySelector("#two"),
				 one: document.querySelector("#one"),
				 zero: document.querySelector("#zero")}

// selector, display & callback for update
const displayScreen = document.querySelector("#display");

function display(output) {
	if (String(output).length > 18) {
		output = Number(output).toPrecision(14);
	}
	displayScreen.textContent = output;
}

// declare global variable storage
const value = {first: undefined,
			   second: undefined,
			   operator: undefined,
			   input: ""}


/* IMPLEMENTING FUNCTIONALITIES */

// take key input
const keypad = document.querySelector("#keypad");
keypad.addEventListener('click', (event) => {
	takeInput(event.target.id);
})


// key to input, input to display output
function takeInput(key) {
// handle numeric keys
	if (Object.hasOwn(numbers, key) && value.input.length < 18) {
		if (value.input == "0") {
			value.input = toDigit(key);
			display(value.input);
		}
		else {
			value.input = value.input + toDigit(key);
			display(value.input);
		}
	}
// handle operator and '=' keys
	else if (Object.hasOwn(operations, key)) {
		// first ever operator
		if (value.first == undefined) {
			value.first = Number(value.input);
		}

		// subsequent operators
		else if (value.first != undefined && value.input != "") {
			value.second = Number(value.input);
			value.first = Number(calculate().toPrecision(14));
			if (value.first == "GTFO") {
				clearAll();
				display("GTFO");
			}
			else {
				display(value.first);
			}
		}
	value.operator = key;
	value.input = "";
	}

// handle function keys
	// C
	else if (key == "clear") {
		clear();
	}
	// CE
	else if (key == "clearAll") {
		clearAll();
	}
	// del
	else if (key == "backspace" ) {
		if (value.input !== "") {
			value.input = value.input.slice(0, -1);
			display(value.input);
		}
		if (value.input.length == 0) {
			value.input = "";
			display(0);
		}
	}
	// .
	else if (key == "decimal") {
		if (!value.input.includes(".")) {
			if (value.input == "") {
				value.input = "0.";
				display(value.input);
			}
			else {
				value.input = value.input + ".";
				display(value.input);
			}
		}
	}
	// +/-
	else if (key == "minus") {
		// input is 0
		if (value.input == "0" || value.input == "") {
			return;
		}
		// input is positive
		if (!value.input.includes("-")) {
			value.input = '-' + value.input;
			display(value.input);
		}
		// input is negative
		else {
			value.input = value.input.slice(1);
			display(value.input);
		}	
	}
}

// do math
function calculate() {
	// check if all three calculation values exist
	if (typeof value.second !== "number")
		return;
	// operations for +, -, /, *
	switch (value.operator) {
		case "add":
			return value.first + value.second;
		case "subtract":
			return value.first - value.second;
		case "divide":
			if (value.second == 0) {
				return "GTFO";
			}
			else {
				return value.first / value.second;
			}
		case "multiply":
			return value.first * value.second;
		case "equal":
			return Number(value.input);
	}
}


// reset variables
function clearAll() {
	value.first = undefined;
	value.second = undefined;
	value.operator = undefined;
	value.input = "";
	display(0);
}

function clear() {
	value.input = "";
	display(0);
}

// turn event.id of number keys into a number
function toDigit(input) {
	if (input == "one")
		return "1";
	else if (input == "two")
		return "2";
	else if (input == "three")
		return "3";
	else if (input == "four")
		return "4";
	else if (input == "five")
		return "5";
	else if (input == "six")
		return "6";
	else if (input == "seven")
		return "7";
	else if (input == "eight")
		return "8";
	else if (input == "nine")
		return "9";
	else if (input == "zero")
		return "0";
}
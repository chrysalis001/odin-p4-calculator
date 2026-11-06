/*
IMPLEMENTATION ORDER
declare global variables and objects

clear()
clearAll()

process()
store()
display()
calculate()
operate()

decimal()
toNegative()
backspace()


variables attached to all keys id
attach event listener to #keypad
click event listener => process(the event)

revised global variables in object:
value.
	firstNumber
	secondNumber
	operand
	staging
	display
	decimal

clearAll() // what it does: clears all variables
			// called when: CE key pressed
display.number = 0
staging.number = 0
number.first = undefined
number.second = undefined
operand.key = undefined

display() // what it does: transform staging.number to number, and append to the display html element
		  // called when: number key pressed, -/+ pressed
	select display html element
	display.number = Number(staging.number)
	append the DOM element with display.number

clear() // what it does: clears staging area while leaving display as is
		// called when: operand key pressed(and number.first and operand input given)
		// 				when pressed C key
	staging.number = undefined
	display.number = 0

store() // what it does: store number input in either first or second position of the object
		// called when: operand key pressed
		// 				'=' key pressed
	case 1, number.first == undefined:
		number.first = Number(display)
	case 2, number.first != undefined:
		number.second = Number(staging.number)

process(key event)	// what it does: accept key input and call display()
					//				 store value needed for calculate() and call it
					// called when: key input event is pressed
if key event == numbers => update display
	number key pressed => staging.number == "" + the number
	display()
if key event == operands or '=' => 
	store()
		case 1, number.first == undefined:
			number.first = Number(display)
		case 2, number.first != undefined:
			number.second = Number(staging.number)
			calculate()
	operand.key = the operand input

	if operand.key == '='
		number.first = undefined
	else
		number.first = display

if key event == '-/+'
	negative()

if key event == '.'
	decimal()

if key event == 'backspace'
	backspace()

if key event == 'clear'
	clear()

if key event == 'clearAll'
	clearAll()

staging.number = ""
toggle.decimal = 0

calculate() // what it does: call operate(), display the result, update number.first & number.second
			// called when: number.first exists and operand key is pressed i.e. process()\case2
if number.second is not a number: return
else:
	result = operate(number.first, operand, number.second)
	display = result
	number.second = undefined

operate() // what it does: operate based on variables number.first, operand, number.second
		  // called when: one of the operand keys are pressed,
		  // 			  but not when any of number.first, number.second and operand.key is undefined
switch for operand
	case 1, operand.key = '+'
		number.first + number.second
	case 2, '-'
	case 3, '*'
	case 4, '/'
		handle divide by zero, "GTFO"
		truncate long decimals, 10-digits

toNegative() // what it does: turn current value on display into negative/positive number
		     // called when: process('-/+')
		staging.number = -1 * Number(staging.number)
		display()

decimal() // what it does: add decimal point in staging.number
		  // called when: process('.')
	if toggle.decimal = 0:
		staging.number = staging.number + '.'
		toggle.decimal
		display()
	else
		return

backspace() // what it does: delete the last key input
			// called when: process('backspace')
	treat staging.number like an array
	staging.number.pop()

*/

// keypad
const clearAllKey = document.querySelector("#clearAll");
const clearKey = document.querySelector("#clear");
const backspaceKey = document.querySelector("#backspace");
const minusKey = document.querySelector("#minus");
const decimalKey = document.querySelector("#decimal");
const equalKey = document.querySelector("#calculate");

const operands = {divide: document.querySelector("#divide"),
				  multiply: document.querySelector("#multiply"),
				  subtract: document.querySelector("#subtract"),
				  add: document.querySelector("#add")}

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


// event listener
const keypad = document.querySelector("#keypad");

keypad.addEventListener('click', (event) => {
	process(event.target.id);
})

// global variables and objects
value = {firstNumber: undefined,
		 secondNumber: undefined,
		 operand: undefined,
		 staging: undefined,
		 display: undefined,
		 decimal: undefined};

function clear() {
	value.staging = "";
	value.display = 0;
}

function clearAll() {
	value.display = 0;
	value.staging = 0;
	value.firstNumber = undefined;
	value.secondNumber = undefined;
	value.operand = undefined;
}

const displayScreen = document.querySelector("#display");

function display() {
	value.display = Number(value.staging);
	displayScreen.textContent = value.display;
}

function store() {
	if (value.firstNumber == undefined) {
		value.firstNumber == value.display;
	}
	else {
		value.secondNumber == Number(value.staging);
	}
}

function calculate() {
	if (typeof value.secondNumber == "number")
		return;
	else {
		value.display = operate();
		value.secondNumber == undefined;
	}
}

function operate() {
	switch(value.operand) {
		case "add":
			return value.firstNumber + value.secondNumber;
		case "subtract":
			return value.firstNumber - value.secondNumber;
		case "multiply":
			result = value.firstNumber * value.secondNumber;
			if (result > 9999999999)
				return 999999999
			else
				return result;
		case "divide":
			if (value.secondNumber = 0) 
				displayScreen.textContent = "GTFO";
			else 
				return value.firstNumber / value.secondNumber;
	}

}

function process(key) {
	if (Object.hasOwn(numbers, key)) {
		value.staging = value.staging + toDigit(key);
		display();
	}
	else if (Object.hasOwn(operands, key) || key == equalKey) {
		store();
		calculate();
	}
	value.operand = key;
	value.staging = ""
}



function toDigit(input) {
	if (input == one)
		return 1;
	else if (input == two)
		return 2;
	else if (input == three)
		return 3;
	else if (input == four)
		return 4;
	else if (input == five)
		return 5;
	else if (input == six)
		return 6;
	else if (input == seven)
		return 7;
	else if (input == eight)
		return 8;
	else if (input == nine)
		return 9;
	else if (input == zero)
		return 0;
}


/*
where we are now:
the calculator, with any number key input, returns NaN
I suspect this is due to going from staging area to the display

the operands and other functions also do not work
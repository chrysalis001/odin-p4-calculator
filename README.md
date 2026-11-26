# Calculator
### Video Demo:  <URL HERE>
## Description:
This is a calculator web app capable of basic arithmetic(i.e. addition, subtraction, multiplication, division). 

It is built using HTML and CSS for barebones user interface and vanilla JavaScript for functionalities.

The user can click UI keys to interact with the calculator. The top display shows the current input or the operation result.

## Features:
Despite the functionalities of not just this calculator in particular but any calculator is more or less the same in real life, Below is delineated features that this calculator supports, at least to the purpose of describing its (lack of) level of sophistication, i.e. what it cannot do.

- Addition, subtraction, multiplication, and division.
- Chained calculations. The operations only evaluate a pair of numbers at a time, hence ignoring the standard operator precedence and performing immediate execution.
- Decimal number input.
- Clear current entry, clear all input, and delete last digit(i.e. backspace) functionality.
- Handling of divisions by zero.
- Floating-point precision management.

## How to Run:
1. clone the following repository: https://github.com/chrysalis001/odin-p4-calculator.git
2. Open the project directory.
3. Open 'index.html' in a web browser.

## How to Use:
- Click the number buttons to enter a number.
- Select an arithmetic operator.
- Enter the next number.
- Either A)select an arithmetic operator to continue entering next calculations. This will immediately execute the previously entered execution and display the result. B)press equal key to calculator the result. Upon further number key stroke it will start receiving new numbers, or the result will be used the first operand of next calculation if operator key is pressed.
- use C button to clear all inputs and results so far.
- use CE button to clear current entry.
- use del button to undo last digit input.
- use -/+ button to make current input a negative number.
- use . button to put decimal point after the last digit input.

## Project Structure:
project/
- index.html
- style.css
- javascript.js
- README.md

1. index.html: Defines the calculator's HTML structure, laying down foundations of the user interface.
2. style.css: On top of HTML applies CSS to implement the calculator's appearance.
3. javscript.js: Implements the calculator's logic based on user interactions.
4. README.md: The current readme file.


## Design Decisons

As will be described below at Implementation Details, the most important issue that determines how the architecture will be implemented is that the calculator, even when receiving identical user input, will behave differently depending on its state, i.e. what it's doing. Therefore it must be laid out that A) what steps are must be taken B) how to distinguish at which stage the calculator is currently in.

The steps to operate two-operand arithmetic are following:
1. Construct the first operand.
2. Accept the first operand.
3. Accept an operator.
4. Construct the second operand.
5. Accept the second operand.
6. A) If equal sign is given:
- Calculate and display the result, and revert to #1. If an operator is given after the result is displayed, the result is now the first operand and the operator just before is now the operator for the upcoming calculation.
7. B) If an operator is given:
- Calculate, with the already-given operator as its input, and revert to #4.

One way for the calculator to be able to distinguish which step of the way it is in is to check for variable(s) whose input order precedes it. Instead of creating a explicit state marker using a boolean variable, This approach was selected for the sake of:
1. succintness in that the snapshot of the value storage provides ample information without explicit markers 
2. not having to flip the boolean switches on and off across the code 
3. to be perfectly blunt, it just came about in that, to implement the boolean markers necessitates understanding what switches need to be present, minimally so. 
However, using snapshot of value storage is intuitive in the sense that it is closely related to the lay understanding of how calculators work and how it goes through abovementioned each step of the way. 

The negative consequences of this choice will be discussed in Limitations section below. Also, it is entirely possible that abovementioned steps may not be strictly adhered by the user, thus creating edge cases. The way this calculator deals with state and its transitions are designed in a way that prevents the known edge cases:
1. Leading zero input
2. Double-consecutive operator input
3. Decimal point input multiple times in a number
4. Lone decimal point as input
5. Division by zero
And so on, which will be discussed below.


## Implementation Details

### Taking input from the user and storing it
User can construct a numeric input to be handed over to the calculator using the keypad laid out on the UI.

Attached to the keypad is an event listener. Only the keypad itself has the event listener rather than all individual buttons, for the ease of coding and marginally better performance. 

The individual keys, when clicked, the event bubbles up. Subsequently, event.target.id, i.e. the button that the click originated, is handed to the function takeInput() as the input variable.

takeInput() checks various conditions to see at which state the calculator is in, and handles key input accordingly. Those conditions involve checking values inside an object called 'value', which contains:
- .first: the first operand, initial value set to undefined
- .second: the second operand, initial value set to undefined
- .operator: the operator, initial value set to undefined
- .input: the number that is being constructed, initial value set to empty string "".

The value object properties being checked and modified plays the key role in how and when the script below is executed.

#### If the pressed key is a number
The calculator concatenates the digits as a numeric string rather than a number, so that, for example, pressing 2 after 1 does not result in 3 being displayed but 12.

If the key stroke is the first ever after launch or Clear All, i.e. the current value that is being constructed is 0, it replaces the zero into the new digit. If it is not, the digit will be concatenated at the tail.

#### If the pressed key is an operator or an equal key
Not only the operator key stroke inputs are used as input for executing operations, it acts as signal marker for the user to letting the calculator know that constructing an operand has finished.

Therefore, when one of the operator keys or equal key's handed as an input variable for takeInput(), it performs different action after checking which state it is in by conditionals that check the value storage object.

After handling such actions, takeInput() function always assigns the operator to value.operator to be used as operator for coming operation. 

Also, it always sets value.input as "", an empty string and its initial state, so that when the user pressed another key it starts afresh and begins constructing a new number.

takeInput()'s action based on the calculator's state is described below:
- If value.first exists. If not, it knows now that the user is handing the first operand in and turn the value.input into a number so it can be used in arithmetic, and stores the value into value.first
- If value.first already exists, the incoming value, i.e. value.input is assigned as value.second. At this point, the calculator has value.first and the operator(received when the user handed over the constructed number the first time). Therefore it calls for calculate() to do arithmetic. 
The result of that operation is assigned to value.first to become the first operand of upcoming calculation.

### Function keys
takeInput() also calls back functions for function keys on the keypad. On top of the value storing and doing basic arithmetics, these functions entail the possibility of various edge cases, which will be aggregated in a section below.

#### 'CE' key
 When 'CE' key is handed to takeInput() as input variable, clear() is called. clear() clears out the number entry that is currently being constructed. It does this by setting value.input to "".
#### 'C' key
When 'C' key is pressed, clearAll() is called. Unlike clear(), this function resets all values of properties inside the value storage object to its initial state, as if the calculator first booted up.
#### 'del' key
When 'del' key is pressed, the current value being constructed loses the its last digit by slice() method.
#### '.' key
When decimal key is pressed, it puts '.' behind value.input, thereby making the ensuing number inputs below decimal.
#### '-/+' key
When '-/+' key is pressed, it turns the current input being constructed into a negative number. It does this by concatenating '-' in front of the value.input, or slicing it out, so it can be toggled on and off.

### Performing arithmetic operations
When takeInput() calls the function calculate(), it accesses the value storage object and returns the result of the operation. Value.operator at the moment decides what arithmetic operation will be performed.

### Converting HTML ID into a numeric string
The function toDigit() takes the HTML ID of the key that was pressed and returns corresponding number in string, which is used constructing value.input by concatenation rather than arithmetic.

### Displaying inputs and output
Display() function's sole responsibility is to replace the display HTML element's text content to its input variable. It is called when the updated information should be provided to the user. 

The displayed value may or may not match the current value.input, depending on which state the calculator is in.

### Bugs, edge cases and their handling
The design decision to determine the calculator's state and its transition by checking the value storage objects greatly affects the handling of edge cases.

#### Leading zero input
Due to takeInput() storing value.first and value.second after it converts them from string to a number, leading zero input does not affect functionality of the calculator. However, it goes against the general, intuitive behavior of a calculator. 

To prevent leading zeroes from piling up, when takeInput() takes its first number input, it checks if the value.input that is being displayed is zero. If so, it replaces the zero with the coming number. In other cases, takeInput() concatenates, not replace.

#### Double-consecutive operator input
In standard calculators, pressing operator in series causes the calculator to overwrite the previous operator.

In web app calculator, this action may cause unintuitive action that the user may not desire. Since the numbers are constructed and then gets handed in only when an operator or an equal key is pressed, pressing operator key hands in the value.input to be stored. But the operator keys, like in normal calculators, does not wipe out the number on display. So if takeInput() takes numbers directly from the display(or a variable that correspond to it) consecutive operator input will result in redundant input.

In this calculator, the number being displayed is separate from value.input. When the calculator should stand by to accept another number, value.input is set to "".

Using this, takeInput(), checks conditions in case of operator input that is other than the first, not only if the value.first exists but also if value.input is not "". If so, it only executes the part of the script that overwrites the value.operator and resetts value.input to ""(unnecessary in this case, but no need to diverge from the standard cases).

#### Decimal points in multiple places
If user presses decimal key, the calculator should know not to add another decimal point below the left-most decimal point if it exists.

Therefore, it checks if value.input includes "." and only executes the decimal-appending script when it doesn't have a decimal point yet. Decimal point can be undone using the backspace function, i.e. del key.

#### Lone decimal point as an input
If at some point of operation value.first is resetted to "", pressing "." key will result in "." being displayed and then ensuing number construct will lack the 0 that should precede other digits. While this does not affect the functionality of the calculator due to value.first and value.second being stored as a number rather than a string, it is not a generally expected behavior of a calculator. Furthermore, only the decimal point being handed in will cause either value.first or value.second to be NaN and cause arithmetic failure.

Therefore, the calculator evaluates if value.input is "" before going about the standard procedure of appending value.input with a decimal point. If it is, it replaces the current value.input of "" to "0." rather than concatenating a ".".

#### Division by zero
Division by zero is not valid math. The specification calls for explicit comment about the user trying to divde by zero. the function calculate(), when called for division, checks if value.second is 0. If so, it returns the error message "GTFO".

takeInput() takes retrun value of calculate() and assigns it to value.first for future operations. Therefore it is possible that user tries to perform arithmetic with the string "GTFO" as one of the operands.

This problem is solved simply by takeInput() checking if value.first is "GTFO" after it assings the result of the arithmetic to value.first. And if so, calling clearAll() and reverting the calculator to its initial state prevents the aforementioned possibility.

#### Floating point (im)precision
JavaScript's limitation handling long numbers below decimal points may produce imprecise arithmetic results.

To handle this, when calculate() is called, toPrecision(14) method is called on its result to hand to value.first only the significant 14 digits. The number 14 here, which can be seen again in display(), is determined by the size of the display.

#### Display output too long
Because this calculator lacks downsizing the font of the display when the result is either too big or has too long trailing digits, It caps the output to 18 digits long. 

display(), before displaying its input variable, checks for the output-as-a-string's length and if it's over 18, toPrecision(14) method is called on the output.

Also, if user tries to construct a number that is over 18 digits long, takeInput() checks if the value.input's length is under 18 and will not concatenate further digit behind.

#### Negative zero or negative sign only as an input
If value.input is zero, "-/+" key may append the zero to a negative zero. While not detrimental to the functionality of the calculator, it is not generally expected behavior of a calculator. 

In addition to toggle on and off the negative sign by checking if the value.input includes "-", a third-case-script is written to idle the calculator if value.input is "0" or "".

## Limitations
There are unimplmented functions that are usually incorporated in a calculator. In addition to such functionalities, there are downside of the design decision of this calculator.

### Design decision on state and state transition
This calculator utilizes the value storage object, not only to store variables needed for arithmetic, but also to determine which state the calculator is in, i.e. what to do with the input as the expected action, even if the input is the same, is different depending on which step of the operation the calculator is in.

Because there are few variables and not much state transition happening, this calculator opted not to use explicit boolean state markers to be checked for conditions and flip-switches that demarcates state transitions.

In doing so, this calculator benefits from not having to track down each switch-flips and not having switch at all.

However, the calculator's state and its transition is implicit and this likely causes bafflement of a third person trying to understand and debug or augment the code.

It could also be the case that more careful thinking before diving into implementing partial functionalities and coming up with what state markers are necessary and how it can be placed when writing pseudocode, could have made for easy writing as well, as this is second version of the try, first try being abandoned due to difficulty understanding even to the programmer who wrote it due to undefined responsibility between functions.

### takeInput() being too concentrated
takeInput(), aside from constructing and storing value.input and then calling calculate(), is responsible for many other functionalities. It would have been best these functionalities were separated into respective call back functions, which would also have the benefit of making testing each compoment of this calculator's script easier.

### Function names could have been better defined

### Lacking UI
This calculator only has basic HTML implementation, hence lacking in more intuitive features like CSS changes when the cursor hovers or clicks a key, or keyboard integration. 

Also, the display could have been more useful if it had the ability to shrink the text content to fit the display size. And showing which state the calculator is in, by showing what the current value.operator is underneath the displayed number like many of real life casio's offerings do, would have been helpful for user executing long chain of arithmetic for not losing track.

The UI as a whole is not responsive and is fixed size.

### Extent of use of LLM
This calculator had no direct HTML, CSS, JavaScript code generated by any LLM. The design decisions and other architecture was implemented without LLMs' advice.

However, during the writing of the codes the syntax was extensively consulted on.

Upon completing the JavaScript implementation, the full script was handed to ChatGPT for bug testing, which proved very useful by flagging many bugs and unforeseen edge cases. The debugging was not provided. After the debugging, it was once fed the code and checked if the bugs still persist, which it reported did not.

Also upon finishing the project, ChatGPT was handed the entirety of the script and provided feedback, especially on architecture, and as to how an experienced dev would have approached this problem. The LLM was asked not only to produce a more eloquent, its own version of the calculator, but also to describe the decision process each step of the way building that calculator. The contents of that consult made the abovementioned critique of the design architecture regarding state transition possible.


// Calculator core logic
// This script assumes the DOM contains elements as defined in index.html.
// No module exports – it runs directly in the browser after the DOM is parsed.

/**
 * Reference to the calculator display element.
 * @type {HTMLElement}
 */
const display = document.getElementById('display');

/**
 * Current operand being entered (as a string).
 * @type {string}
 */
let currentOperand = '';
/**
 * Previously entered operand (as a string) before an operator is chosen.
 * @type {string}
 */
let previousOperand = '';
/**
 * The selected operator ("+", "-", "*", "/") or null.
 * @type {string|null}
 */
let operation = null;

/**
 * Updates the calculator display. Shows the current operand or "0" if empty.
 */
function updateDisplay() {
    display.textContent = currentOperand || '0';
}

/**
 * Appends a number or decimal point to the current operand.
 * Prevents multiple decimal points in a single operand.
 * @param {string} number - The character to append ("0"‑"9" or ".").
 */
function appendNumber(number) {
    // Prevent multiple leading zeros (except when after a decimal point)
    if (number === '0' && currentOperand === '0') return;
    // Prevent more than one decimal point
    if (number === '.' && currentOperand.includes('.')) return;
    // If the operand is empty and the user presses '.', prepend a leading zero
    if (number === '.' && currentOperand === '') {
        currentOperand = '0.';
    } else {
        currentOperand += number;
    }
    updateDisplay();
}

/**
 * Stores the current operand as the previous operand, records the operator,
 * and clears the current operand for the next number entry.
 * @param {string} op - One of "+", "-", "*", "/".
 */
function chooseOperator(op) {
    if (currentOperand === '' && previousOperand === '') return; // nothing to operate on
    // If there is already a previous operand and an operator, compute first
    if (previousOperand !== '' && operation !== null && currentOperand !== '') {
        compute();
    }
    operation = op;
    previousOperand = currentOperand || previousOperand; // keep previous if current empty
    currentOperand = '';
    updateDisplay();
}

/**
 * Performs the calculation based on the stored previousOperand, currentOperand,
 * and selected operation. Handles division by zero gracefully.
 */
function compute() {
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    if (isNaN(prev) || isNaN(current)) return;
    let result;
    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                alert('Error: Division by zero');
                clear();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    // Trim unnecessary trailing zeros (e.g., 2.0 -> 2)
    currentOperand = Number.isInteger(result) ? result.toString() : result.toString();
    previousOperand = '';
    operation = null;
    updateDisplay();
}

/**
 * Resets the calculator state and updates the display.
 */
function clear() {
    currentOperand = '';
    previousOperand = '';
    operation = null;
    updateDisplay();
}

/**
 * Deletes the last character of the current operand.
 */
function deleteLast() {
    currentOperand = currentOperand.slice(0, -1);
    updateDisplay();
}

/**
 * Handles click events from calculator buttons.
 * Dispatches to the appropriate function based on the button's data-action attribute.
 * @param {MouseEvent} e
 */
function handleButtonClick(e) {
    const button = e.target;
    const action = button.dataset.action;
    if (!action) return; // click outside a button

    switch (action) {
        case 'number':
            appendNumber(button.dataset.number);
            break;
        case 'decimal':
            appendNumber('.');
            break;
        case 'operator':
            chooseOperator(button.dataset.operator);
            break;
        case 'equals':
            compute();
            break;
        case 'clear':
            clear();
            break;
        case 'delete':
            deleteLast();
            break;
        default:
            // No action needed
            break;
    }
}

/**
 * Handles keyboard input, mapping keys to calculator functions.
 * @param {KeyboardEvent} e
 */
function handleKeyboard(e) {
    const key = e.key;
    if (/[0-9]/.test(key)) {
        appendNumber(key);
        return;
    }
    if (key === '.' ) {
        appendNumber('.');
        return;
    }
    if (['+', '-', '*', '/'].includes(key)) {
        chooseOperator(key);
        return;
    }
    if (key === 'Enter' || key === '=') {
        compute();
        return;
    }
    if (key === 'Backspace') {
        deleteLast();
        return;
    }
    if (key === 'Escape') {
        clear();
        return;
    }
}

/**
 * Initializes event listeners for button clicks and keyboard input.
 */
function initEventListeners() {
    const buttons = document.querySelectorAll('.calculator-buttons button');
    buttons.forEach(btn => btn.addEventListener('click', handleButtonClick));
    window.addEventListener('keydown', handleKeyboard);
}

// Initialize the calculator UI
initEventListeners();
updateDisplay();

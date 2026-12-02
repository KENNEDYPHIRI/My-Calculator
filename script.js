
const display = document.getElementById("display");

let firstNumber = null;
let currentOperator = null;
let waitingForSecondNumber = false;


function appendNumber(number) {

    if (waitingForSecondNumber) {
        display.value = number;
        waitingForSecondNumber = false;
        return;
    }

    if (number === "." && display.value.includes(".")) {
        return;
    }

    if (display.value === "0" && number !== ".") {
        display.value = number;
    } else {
        display.value += number;
    }
}

function chooseOperator(operator) {

    const inputValue = parseFloat(display.value);

    if (isNaN(inputValue)) {
        return;
    }

    if (currentOperator !== null && !waitingForSecondNumber) {
        calculate();
    }

    firstNumber = parseFloat(display.value);
    currentOperator = operator;
    waitingForSecondNumber = true;
}

function calculate() {

    if (currentOperator === null || firstNumber === null) {
        return;
    }

    const secondNumber = parseFloat(display.value);

    if (isNaN(secondNumber)) {
        return;
    }

    let result;

    switch (currentOperator) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":

            if (secondNumber === 0) {
                display.value = "Error";
                resetCalculator();
                return;
            }

            result = firstNumber / secondNumber;
            break;

        default:
            return;
    }

    result = parseFloat(result.toFixed(10));

    display.value = result;

    firstNumber = result;
    currentOperator = null;
    waitingForSecondNumber = true;
}

function clearDisplay() {

    display.value = "0";

    firstNumber = null;
    currentOperator = null;
    waitingForSecondNumber = false;
}

function deleteLast() {

    if (waitingForSecondNumber) {
        return;
    }

    if (
        display.value.length === 1 ||
        display.value === "Error"
    ) {
        display.value = "0";
    } else {
        display.value = display.value.slice(0, -1);
    }
}

function percentage() {

    const number = parseFloat(display.value);

    if (isNaN(number)) {
        return;
    }

    display.value = number / 100;
}

function resetCalculator() {

    firstNumber = null;
    currentOperator = null;
    waitingForSecondNumber = false;
}

document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (!isNaN(key) || key === ".") {
        appendNumber(key);
    }

    else if (key === "+") {
        chooseOperator("+");
    }

    else if (key === "-") {
        chooseOperator("-");
    }

    else if (key === "*") {
        chooseOperator("*");
    }

    else if (key === "/") {
        chooseOperator("/");
    }

    else if (key === "Enter" || key === "=") {
        calculate();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Escape") {
        clearDisplay();
    }

    else if (key === "%") {
        percentage();
    }
});
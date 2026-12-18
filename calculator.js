let currentNumber = "0";
let previousNumber = "";
let selectedOperator = "";
let startNewNumber = false;

const display = document.getElementById("display");

function operatorSymbol(operator) {
  if (operator === "*") return "×";
  if (operator === "/") return "÷";
  if (operator === "-") return "−";
  return operator;
}

function updateDisplay() {
  if (selectedOperator && previousNumber !== "") {
    display.value = previousNumber + " " + operatorSymbol(selectedOperator) + " " + (startNewNumber ? "" : currentNumber);
  } else {
    display.value = currentNumber;
  }
}

function enterNumber(number) {
  if (currentNumber === "Cannot divide by zero") {
    clearCalculator();
  }

  if (startNewNumber || currentNumber === "0") {
    currentNumber = number;
    startNewNumber = false;
  } else {
    currentNumber += number;
  }

  updateDisplay();
}

function enterDecimal() {
  if (currentNumber === "Cannot divide by zero") {
    clearCalculator();
  }

  if (startNewNumber) {
    currentNumber = "0";
    startNewNumber = false;
  }

  if (!currentNumber.includes(".")) {
    currentNumber += ".";
  }

  updateDisplay();
}

function chooseOperator(operator) {
  if (currentNumber === "Cannot divide by zero") {
    clearCalculator();
  }

  if (selectedOperator && !startNewNumber) {
    calculate();
  }

  if (selectedOperator && startNewNumber) {
    selectedOperator = operator;
  } else {
    previousNumber = currentNumber;
    selectedOperator = operator;
  }

  startNewNumber = true;
  updateDisplay();
}

function calculate() {
  if (!selectedOperator || previousNumber === "") {
    return;
  }

  const first = Number(previousNumber);
  const second = Number(currentNumber);
  let result;

  if (selectedOperator === "+") {
    result = first + second;
  } else if (selectedOperator === "-") {
    result = first - second;
  } else if (selectedOperator === "*") {
    result = first * second;
  } else if (selectedOperator === "/") {
    if (second === 0) {
      currentNumber = "Cannot divide by zero";
      selectedOperator = "";
      previousNumber = "";
      startNewNumber = true;
      updateDisplay();
      return;
    }
    result = first / second;
  }

  currentNumber = String(Number(result.toFixed(8)));
  previousNumber = "";
  selectedOperator = "";
  startNewNumber = true;
  updateDisplay();
}

function clearCalculator() {
  currentNumber = "0";
  previousNumber = "";
  selectedOperator = "";
  startNewNumber = false;
  updateDisplay();
}

function deleteLastDigit() {
  if (startNewNumber || currentNumber === "Cannot divide by zero") {
    return;
  }

  currentNumber = currentNumber.slice(0, -1);

  if (currentNumber === "" || currentNumber === "-") {
    currentNumber = "0";
  }

  updateDisplay();
}

document.addEventListener("keydown", function (event) {
  if (/^[0-9]$/.test(event.key)) {
    enterNumber(event.key);
  } else if (event.key === ".") {
    enterDecimal();
  } else if (["+", "-", "*", "/"].includes(event.key)) {
    chooseOperator(event.key);
  } else if (event.key === "Enter" || event.key === "=") {
    calculate();
  } else if (event.key === "Backspace") {
    deleteLastDigit();
  } else if (event.key === "Escape") {
    clearCalculator();
  } else {
    return;
  }

  event.preventDefault();
});

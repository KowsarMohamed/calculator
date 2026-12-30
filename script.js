
const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");
const buttons = document.querySelectorAll("button");

let currentNumber = "0";
let previousNumber = "";
let operator = null;
let shouldReset = false;

function updateDisplay() {
  currentDisplay.textContent = currentNumber;
}

function addNumber(number) {
  if (currentNumber === "Error") {
    currentNumber = "0";
  }

  if (shouldReset) {
    currentNumber = "0";
    shouldReset = false;
  }

  if (number === ".") {
    if (!currentNumber.includes(".")) {
      currentNumber += ".";
    }
  } else {
    currentNumber =
      currentNumber === "0"
        ? number
        : currentNumber + number;
  }

  updateDisplay();
}

function chooseOperator(selectedOperator) {
  if (currentNumber === "Error") return;

  if (operator && !shouldReset) {
    calculate();
  }

  previousNumber = currentNumber;
  operator = selectedOperator;

  previousDisplay.textContent =
    `${previousNumber} ${operator}`;

  shouldReset = true;
}

function calculate() {
  if (!operator || previousNumber === "") return;

  const first = Number(previousNumber);
  const second = Number(currentNumber);
  let result;

  if (operator === "+") {
    result = first + second;
  } else if (operator === "-") {
    result = first - second;
  } else if (operator === "*") {
    result = first * second;
  } else if (operator === "/") {
    if (second === 0) {
      currentNumber = "Error";
      previousDisplay.textContent =
        "Cannot divide by zero";
      operator = null;
      previousNumber = "";
      shouldReset = true;
      updateDisplay();
      return;
    }

    result = first / second;
  }

  if (!Number.isFinite(result)) {
    currentNumber = "Error";
  } else {
    currentNumber = String(
      Number(result.toPrecision(12))
    );
  }

  previousDisplay.textContent =
    `${previousNumber} ${operator} ${second} =`;

  operator = null;
  previousNumber = "";
  shouldReset = true;

  updateDisplay();
}

function clearCalculator() {
  currentNumber = "0";
  previousNumber = "";
  operator = null;
  shouldReset = false;

  previousDisplay.textContent = "";
  updateDisplay();
}

function deleteNumber() {
  if (shouldReset || currentNumber === "Error") {
    currentNumber = "0";
    shouldReset = false;
  } else {
    currentNumber =
      currentNumber.length > 1
        ? currentNumber.slice(0, -1)
        : "0";
  }

  updateDisplay();
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    if (button.dataset.number !== undefined) {
      addNumber(button.dataset.number);
    }

    if (button.dataset.operator) {
      chooseOperator(button.dataset.operator);
    }

    if (button.dataset.action === "equals") {
      calculate();
    }

    if (button.dataset.action === "clear") {
      clearCalculator();
    }

    if (button.dataset.action === "delete") {
      deleteNumber();
    }
  });
});

updateDisplay();

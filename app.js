const currentOperand = document.querySelector('.current-operand');
const previousOperand = document.querySelector('.previous-operand');
const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const equalsButton = document.querySelector('[data-action="calculate"]');
const deleteButton = document.querySelector('[data-action="delete"]');
const clearButton = document.querySelector('[data-action="clear"]');

let currentValue = '';
let previousValue = '';
let currentOperator = null;

function updateDisplay() {
  currentOperand.innerText = currentValue === '' ? '0' : currentValue;
  if (currentOperator && previousValue !== '') {
    previousOperand.innerText = `${previousValue} ${currentOperator}`;
  } else {
    previousOperand.innerText = '';
  }
}

function appendNumber(number) {
  if (number === '.' && currentValue.includes('.')) return;
  if (number === '0' && currentValue === '0') return;
  currentValue = currentValue === '0' && number !== '.' ? number : currentValue + number;
}

function chooseOperator(operator) {
  if (currentValue === '') return;
  if (previousValue !== '') {
    calculateResult();
  }
  currentOperator = operator;
  previousValue = currentValue;
  currentValue = '';
}

function calculateResult() {
  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);
  if (isNaN(prev) || isNaN(current)) return;

  let result;
  switch (currentOperator) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '×':
      result = prev * current;
      break;
    case '÷':
      result = current === 0 ? 'Error' : prev / current;
      break;
    case '%':
      result = prev % current;
      break;
    default:
      return "error";
  }

  currentValue = result.toString();
  previousValue = '';
  currentOperator = null;
}

function deleteLastDigit() {
  currentValue = currentValue.slice(0, -1);
}

function clearAll() {
  currentValue = '';
  previousValue = '';
  currentOperator = null;
}

numberButtons.forEach((button) => {
  button.addEventListener('click', () => {
    appendNumber(button.dataset.number);
    updateDisplay();
  });
});

operatorButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.dataset.operator) {
      chooseOperator(button.dataset.operator);
      updateDisplay();
    }
  });
});

equalsButton.addEventListener('click', () => {
  calculateResult();
  updateDisplay();
});

deleteButton.addEventListener('click', () => {
  deleteLastDigit();
  updateDisplay();
});

clearButton.addEventListener('click', () => {
  clearAll();
  updateDisplay();
});

updateDisplay();

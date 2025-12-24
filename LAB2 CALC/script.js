let current = '0';
let previous = null;
let operation = null;

function updateDisplay() {
  document.getElementById('display').textContent = current;
}

function appendNumber(num) {
  if (current === '0' && num !== '.') current = num;
  else current += num;
  updateDisplay();
}

function clearDisplay() {
  current = '0';
  previous = null;
  operation = null;
  updateDisplay();
}

function setOperation(op) {
  previous = current;
  operation = op;
  current = '0';
}

function calculate() {
  if (!operation || previous === null) return;
  const a = parseFloat(previous);
  const b = parseFloat(current);
  let result = 0;

  switch (operation) {
    case '+': result = a + b; break;
    case '-': result = a - b; break;
    case '*': result = a * b; break;
    case '/': result = b === 0 ? 'Error' : a / b; break;
  }

  current = result.toString();
  operation = null;
  previous = null;
  updateDisplay();
}

updateDisplay();

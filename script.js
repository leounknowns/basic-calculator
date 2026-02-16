// Grab display elements
const display1 = document.querySelector('.display1');
const display2 = document.querySelector('.display2');

// Grab all buttons
const buttons = document.querySelectorAll('.keys button');

// Calculator state
let currentInput = '';
let previousInput = '';
let operator = '';
let resultDisplayed = false;

// Function to update display
function updateDisplay() {
    display2.textContent = currentInput || '0';
    display1.textContent = previousInput + (operator || '');
}

// Perform calculation
function calculate() {
    let a = parseFloat(previousInput);
    let b = parseFloat(currentInput);
    let res;

    switch(operator) {
        case '+':
            res = a + b;
            break;
        case '-':
            res = a - b;
            break;
        case '*':
            res = a * b;
            break;
        case '÷':
            if (b === 0) return 'Error';
            res = a / b;
            break;
        default:
            return '';
    }

    return res.toString();
}

// Handle button clicks
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        const cls = button.classList;

        // Number button
        if (cls.contains('number')) {
            if (resultDisplayed) {
                currentInput = '';
                resultDisplayed = false;
            }
            // Prevent multiple decimals
            if (value === '.' && currentInput.includes('.')) return;

            currentInput += value;
            updateDisplay();
        }

        // Operator button
        else if (cls.contains('operator')) {

            // Equal button
            if (value === '=') {
                if (!currentInput || !previousInput || !operator) return;

                const res = calculate();
                currentInput = res;
                previousInput = '';
                operator = '';
                resultDisplayed = true;
                updateDisplay();
            }
            // Other operators
            else {
                if (currentInput === '') return; // ignore operator if no number yet

                if (previousInput && operator) {
                    // Chaining operations
                    const res = calculate();
                    previousInput = res;
                } else {
                    previousInput = currentInput;
                }

                operator = value;
                currentInput = '';
                updateDisplay();
            }
        }

        // Clear Entry
        else if (cls.contains('clear') && value === 'CE') {
            currentInput = '';
            updateDisplay();
        }

        // Clear All
        else if (cls.contains('clear') && value === 'C') {
            currentInput = '';
            previousInput = '';
            operator = '';
            updateDisplay();
        }
        // Clear Last Entry
        else if (cls.contains('clear') && value === 'X') {
            if (resultDisplayed) {
                currentInput = '';
                resultDisplayed = false;
            }
            else {
                currentInput = currentInput.slice(0, -1);
            }
            updateDisplay();
        }
    });
});  
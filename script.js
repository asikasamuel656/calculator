const display = document.getElementById("display");
let justCalculated = false;

function appendValue(value) {
    const operators = ['+', '-', '*', '/', '%'];
    const lastChar = display.value.slice(-1);

    // If result was just calculated, start fresh on number input
    if (justCalculated && !isNaN(value)) {
        display.value = value;
        justCalculated = false;
        return;
    }

    justCalculated = false;

    // Prevent two operators in a row
    if (operators.includes(value) && operators.includes(lastChar)) {
        return;
    }

    // Prevent leading zero
    if (display.value === '0' && !isNaN(value)) {
        display.value = value;
        return;
    }

    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
        justCalculated = true;
    } catch {
        display.value = 'Error';
        justCalculated = true;
    }
}

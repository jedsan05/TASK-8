function addToDisplay(value) {
    const display = document.getElementById('display');
    const currentValue = display.value;

    const operators = ['+', '-', 'x', '÷'];
    const lastChar = currentValue.slice(-1);

    if (operators.includes(lastChar) && operators.includes(value)) {
        return;
    }

    display.value += value;
}

function clearDisplay() {
    const display = document.getElementById('display');
    display.value = ''; 
}

function calculate() {
    const display = document.getElementById('display');
    let expression = display.value;

    expression = expression.replace(/x/g, '*').replace(/÷/g, '/');

    try {
        const result = eval(expression);
        display.value = result;
    } catch (error) {
        display.value = 'Error';
    }
}
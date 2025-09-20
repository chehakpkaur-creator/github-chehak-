let display = document.getElementById('display');

function appendValue(value) {
    const operators = ['+', '-', '*', '/', '%'];
    const lastChar = display.value.slice(-1);

    // Don't allow operator first
    if (operators.includes(value) && display.value === "") return;

    // Replace last operator if multiple entered
    if (operators.includes(value) && operators.includes(lastChar)) {
        display.value = display.value.slice(0, -1) + value;
        return;
    }

    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculateResult() {
    try {
        // Replace % with /100 for calculation
        let expression = display.value.replace(/%/g, "/100");
        display.value = eval(expression);
    } catch {
        display.value = "Error";
    }
}

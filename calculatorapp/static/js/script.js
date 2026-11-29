
let display = document.getElementById("display");

// Add numbers and operators
function append(value) {
    display.value += value;
}

// Clear all values
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {
        let expression = display.value;

        if (expression === "") {
            return;
        }

        expression = expression.replace(/%/g, "/100");

        let result = Function('"use strict"; return (' + expression + ')')();

        if (Number.isFinite(result)) {
            display.value = result;
        } else {
            display.value = "Error";
        }

    } catch (error) {
        display.value = "Error";
    }
}

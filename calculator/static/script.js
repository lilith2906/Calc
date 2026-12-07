const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

let expression = "";
let calculated = false;

function updateDisplay() {
    display.value = expression || "0";
}

function calculateResult() {
    try {
        if (!expression) {
            return;
        }

        const safeExpression = expression.replace(/[^0-9+\-*/.]/g, "");

        if (!safeExpression) {
            return;
        }

        const result = Function(
            '"use strict"; return (' + safeExpression + ')'
        )();

        if (!Number.isFinite(result)) {
            display.value = "Error";
            expression = "";
            return;
        }

        expression = String(Number(result.toPrecision(12)));
        calculated = true;
        updateDisplay();

    } catch {
        display.value = "Error";
        expression = "";
    }
}

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            expression = "";
            calculated = false;
            updateDisplay();
            return;
        }

        if (action === "delete") {
            expression = expression.slice(0, -1);
            calculated = false;
            updateDisplay();
            return;
        }

        if (action === "percent") {
            const number = Number(expression);

            if (expression && Number.isFinite(number)) {
                expression = String(number / 100);
                calculated = false;
                updateDisplay();
            }

            return;
        }

        if (action === "decimal") {
            if (calculated) {
                expression = "";
                calculated = false;
            }

            const parts = expression.split(/[+\-*/]/);
            const currentNumber = parts[parts.length - 1];

            if (!currentNumber.includes(".")) {
                expression += currentNumber === "" ? "0." : ".";
            }

            updateDisplay();
            return;
        }

        if (action === "calculate") {
            calculateResult();
            return;
        }

        if (value !== undefined) {

            if (calculated && /[0-9]/.test(value)) {
                expression = "";
            }

            calculated = false;

            if (/[+\-*/]/.test(value)) {
                if (!expression && value !== "-") {
                    return;
                }

                if (/[+\-*/]$/.test(expression)) {
                    expression = expression.slice(0, -1);
                }
            }

            expression += value;
            updateDisplay();
        }
    });
});

updateDisplay();
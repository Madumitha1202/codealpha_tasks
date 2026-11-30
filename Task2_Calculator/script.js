const display = document.getElementById("display");
const result = document.getElementById("result");

const buttons = document.querySelectorAll("[data-value]");
const clearBtn = document.querySelector(".clear");
const deleteBtn = document.querySelector(".delete");
const equalBtn = document.querySelector(".equal");

// Calculate result safely for basic arithmetic
function calculate(expression) {
    if (!expression || !/^[0-9+\-*/.() ]+$/.test(expression)) {
        return null;
    }

    try {
        const answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(answer)) {
            return null;
        }

        return answer;
    } catch {
        return null;
    }
}

// Update live result
function updateResult() {
    const answer = calculate(display.value);

    if (answer === null) {
        result.textContent = "Result: -";
    } else {
        result.textContent = "Result: " + answer;
    }
}

// Number and operator buttons
buttons.forEach(button => {
    button.addEventListener("click", () => {
        display.value += button.dataset.value;
        updateResult();
    });
});

// Clear all
clearBtn.addEventListener("click", () => {
    display.value = "";
    result.textContent = "Result: 0";
});

// Delete last character
deleteBtn.addEventListener("click", () => {
    display.value = display.value.slice(0, -1);
    updateResult();
});

// Show final answer
equalBtn.addEventListener("click", () => {
    const answer = calculate(display.value);

    if (answer === null) {
        result.textContent = "Invalid Expression";
    } else {
        display.value = answer;
        result.textContent = "Result: " + answer;
    }
});

// Keyboard support
display.addEventListener("input", () => {
    updateResult();
});

display.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        event.preventDefault();
        equalBtn.click();
    }

    if (event.key === "Escape") {
        clearBtn.click();
    }
});

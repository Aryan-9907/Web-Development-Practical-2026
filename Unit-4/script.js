// Practical 4 - Interactive Simple Calculator

// A separate function for each calculation
function add(a, b)      { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b)   { return a / b; }

// Show a message on the webpage using DOM methods
function showMessage(text, isError) {
    const result = document.getElementById("result");
    result.textContent = text;
    result.classList.toggle("error", isError);
}

// Read the inputs, check them, then run the chosen operation
function calculate(operation, symbol) {
    const first = document.getElementById("num1").value;
    const second = document.getElementById("num2").value;

    // Both numbers are needed
    if (first === "" || second === "") {
        showMessage("Please enter both numbers.", true);
        return;
    }

    const a = Number(first);
    const b = Number(second);

    // Conditional statement to prevent division by zero
    if (operation === divide && b === 0) {
        showMessage("Error: cannot divide by zero.", true);
        return;
    }

    // Trim floating point noise, e.g. 0.1 + 0.2 shows as 0.3
    const answer = Number(operation(a, b).toPrecision(12));
    showMessage(a + " " + symbol + " " + b + " = " + answer, false);
}

// addEventListener() handles each button click
document.getElementById("add").addEventListener("click", () => calculate(add, "+"));
document.getElementById("subtract").addEventListener("click", () => calculate(subtract, "−"));
document.getElementById("multiply").addEventListener("click", () => calculate(multiply, "×"));
document.getElementById("divide").addEventListener("click", () => calculate(divide, "÷"));

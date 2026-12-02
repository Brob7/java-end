
// Wait for the HTML document to load
document.addEventListener("DOMContentLoaded", () => {

    // Get the calculator elements
    const screen = document.getElementById("screen");
    const buttonsContainer = document.querySelector(".buttons");

    const themeRadios = [
        document.getElementById("check1"),
        document.getElementById("check2"),
        document.getElementById("check3")
    ];

    const slider = document.getElementById("slider");

    // Calculator variables
    let currentInput = "0";
    let firstOperand = null;
    let selectedOperator = null;
    let waitingForSecondOperand = false;


    // Format numbers on the screen
    function formatForScreen(value) {

        if (value === "Error" || value === "Cannot divide by zero") {
            return value;
        }

        if (/[eE]/.test(value)) {
            return Number(value).toLocaleString("en-US", {
                maximumSignificantDigits: 10
            });
        }

        const isNegative = value.startsWith("-");
        const unsignedValue = isNegative ? value.slice(1) : value;

        const [integerPart, decimalPart] = unsignedValue.split(".");

        const formattedInteger = Number(integerPart || "0").toLocaleString("en-US", {
            maximumFractionDigits: 0
        });

        return `${isNegative ? "-" : ""}${formattedInteger}${
            decimalPart !== undefined ? `.${decimalPart}` : ""
        }`;
    }


    // Update the calculator screen
    function updateScreen() {
        screen.textContent = formatForScreen(currentInput);
    }


    // Input numbers
    function inputDigit(digit) {

        if (currentInput === "Error" || waitingForSecondOperand) {

            currentInput = digit;
            waitingForSecondOperand = false;

        } else if (currentInput === "0") {

            currentInput = digit;

        } else {

            currentInput += digit;

        }

        updateScreen();
    }


    // Input decimal point
    function inputDecimal() {

        if (currentInput === "Error" || waitingForSecondOperand) {

            currentInput = "0.";
            waitingForSecondOperand = false;

        } else if (!currentInput.includes(".")) {

            currentInput += ".";

        }

        updateScreen();
    }


    // Perform mathematical calculations
    function calculateResult(first, second, operation) {

        let result;

        switch (operation) {

            case "+":
                result = first + second;
                break;

            case "-":
                result = first - second;
                break;

            case "*":
                result = first * second;
                break;

            case "/":

                if (second === 0) {
                    return null;
                }

                result = first / second;
                break;

            default:
                return null;
        }

        result = Number(result.toPrecision(12));

        return Object.is(result, -0) ? 0 : result;
    }


    // Display error
    function showError() {

        currentInput = "Cannot divide by zero";

        firstOperand = null;
        selectedOperator = null;

        waitingForSecondOperand = true;

        updateScreen();
    }


    // Select an operator
    function chooseOperator(nextOperator) {

        if (
            currentInput === "Error" ||
            currentInput === "Cannot divide by zero"
        ) {
            return;
        }

        const inputValue = Number(currentInput);

        if (selectedOperator && waitingForSecondOperand) {

            selectedOperator = nextOperator;
            return;

        }

        if (firstOperand === null) {

            firstOperand = inputValue;

        } else if (selectedOperator) {

            const result = calculateResult(
                firstOperand,
                inputValue,
                selectedOperator
            );

            if (result === null) {

                showError();
                return;

            }

            currentInput = String(result);
            firstOperand = result;

            updateScreen();
        }

        selectedOperator = nextOperator;

        waitingForSecondOperand = true;
    }


    // Calculate the final answer
    function calculate() {

        if (
            selectedOperator === null ||
            firstOperand === null ||
            currentInput === "Error" ||
            currentInput === "Cannot divide by zero"
        ) {
            return;
        }

        const secondOperand = waitingForSecondOperand
            ? firstOperand
            : Number(currentInput);

        const result = calculateResult(
            firstOperand,
            secondOperand,
            selectedOperator
        );

        if (result === null) {

            showError();
            return;

        }

        currentInput = String(result);

        firstOperand = null;
        selectedOperator = null;

        waitingForSecondOperand = true;

        updateScreen();
    }


    // Delete the last digit
    function deleteLastDigit() {

        if (
            currentInput === "Error" ||
            currentInput === "Cannot divide by zero" ||
            waitingForSecondOperand
        ) {

            currentInput = "0";
            waitingForSecondOperand = false;

        } else if (
            currentInput.length <= 1 ||
            (currentInput.length === 2 && currentInput.startsWith("-"))
        ) {

            currentInput = "0";

        } else {

            currentInput = currentInput.slice(0, -1);

        }

        updateScreen();
    }


    // Reset the calculator
    function resetCalculator() {

        currentInput = "0";

        firstOperand = null;
        selectedOperator = null;

        waitingForSecondOperand = false;

        updateScreen();
    }


    // Adding click events to calculator buttons
    buttonsContainer.querySelectorAll("button").forEach((button) => {

        button.addEventListener("click", () => {

            const value = button.textContent.trim();

            if (button.classList.contains("reset")) {

                resetCalculator();

            } else if (button.classList.contains("delete")) {

                deleteLastDigit();

            } else if (
                button.classList.contains("equal") ||
                value === "="
            ) {

                calculate();

            } else if (/^\d$/.test(value)) {

                inputDigit(value);

            } else if (value === ".") {

                inputDecimal();

            } else if (["+", "-", "*", "/"].includes(value)) {

                chooseOperator(value);

            }

        });

    });


    // The three calculator themes
    const themes = [

        // Theme 1
        {
            page: "hsl(222, 26%, 31%)",
            text: "#ffffff",
            screen: "hsl(224, 36%, 15%)",
            keypad: "hsl(223, 31%, 20%)",
            key: "hsl(30, 25%, 89%)",
            keyText: "hsl(221, 14%, 31%)",
            keyShadow: "hsl(28, 16%, 65%)",
            special: "hsl(225, 21%, 49%)",
            specialShadow: "hsl(224, 28%, 35%)",
            equal: "hsl(6, 63%, 56%)",
            equalShadow: "hsl(6, 70%, 34%)",
            toggle: "hsl(223, 31%, 20%)",
            accent: "hsl(6, 63%, 50%)"
        },

        // Theme 2
        {
            page: "hsl(0, 0%, 90%)",
            text: "hsl(60, 10%, 19%)",
            screen: "hsl(0, 0%, 93%)",
            keypad: "hsl(0, 5%, 81%)",
            key: "hsl(45, 7%, 89%)",
            keyText: "hsl(60, 10%, 19%)",
            keyShadow: "hsl(35, 11%, 61%)",
            special: "hsl(185, 42%, 37%)",
            specialShadow: "hsl(185, 58%, 25%)",
            equal: "hsl(25, 98%, 40%)",
            equalShadow: "hsl(25, 99%, 27%)",
            toggle: "hsl(0, 5%, 81%)",
            accent: "hsl(25, 98%, 40%)"
        },

        // Theme 3
        {
            page: "hsl(268, 75%, 9%)",
            text: "hsl(52, 100%, 62%)",
            screen: "hsl(268, 71%, 12%)",
            keypad: "hsl(268, 71%, 12%)",
            key: "hsl(268, 47%, 21%)",
            keyText: "hsl(52, 100%, 62%)",
            keyShadow: "hsl(290, 70%, 36%)",
            special: "hsl(281, 89%, 26%)",
            specialShadow: "hsl(285, 91%, 52%)",
            equal: "hsl(176, 100%, 44%)",
            equalShadow: "hsl(177, 92%, 70%)",
            toggle: "hsl(268, 71%, 12%)",
            accent: "hsl(176, 100%, 44%)"
        }

    ];


    // Apply the selected theme
    function applyTheme(themeIndex) {

        const theme = themes[themeIndex];

        const header = document.querySelector(".calculator-header");
        const display = document.querySelector(".display");
        const keypad = document.querySelector(".buttons");
        const toggle = document.querySelector(".toggle");
        const themeNumbers = document.querySelector(".theme-numbers");

        document.body.style.backgroundColor = theme.page;

        if (header) header.style.color = theme.text;

        if (display) display.style.backgroundColor = theme.screen;

        if (screen) screen.style.color = theme.text;

        if (keypad) keypad.style.backgroundColor = theme.keypad;

        if (toggle) toggle.style.backgroundColor = theme.toggle;

        if (themeNumbers) themeNumbers.style.color = theme.text;


        buttonsContainer.querySelectorAll("button").forEach((button) => {

            if (button.classList.contains("equal")) {

                button.style.backgroundColor = theme.equal;

                button.style.color = themeIndex === 1
                    ? "#ffffff"
                    : themeIndex === 2
                        ? "hsl(198, 20%, 13%)"
                        : "#ffffff";

                button.style.boxShadow = `0 3px ${theme.equalShadow}`;

            } else if (
                button.classList.contains("delete") ||
                button.classList.contains("reset")
            ) {

                button.style.backgroundColor = theme.special;
                button.style.color = "#ffffff";

                button.style.boxShadow = `0 3px ${theme.specialShadow}`;

            } else {

                button.style.backgroundColor = theme.key;
                button.style.color = theme.keyText;

                button.style.boxShadow = `0 3px ${theme.keyShadow}`;

            }

        });


        // Move the theme slider
        if (slider) {

            slider.style.left = ["5px", "26px", "47px"][themeIndex];

            slider.style.backgroundColor = theme.accent;

        }

    }


    // Listen for theme changes
    themeRadios.forEach((radio, index) => {

        if (!radio) return;

        radio.addEventListener("change", () => {

            if (radio.checked) {

                applyTheme(index);

            }

        });

    });


    // Load the selected theme when the page opens
    const selectedThemeIndex = themeRadios.findIndex(
        (radio) => radio && radio.checked
    );

    applyTheme(selectedThemeIndex === -1 ? 0 : selectedThemeIndex);

    updateScreen();

});

// keyboard support
document.addEventListener("keydown", (event) => {
    const key = event.key;
});

// prevent default browser actions for calculator
// if ("0123456789.".includes.(key)) 
if (
    /^[0-9]$/.test(key) ||
    ["+", "-", "*", "/", "=", "Enter", "Backspace", "Delete", "Escape"].includes(key)
) {
    event.preventDefault();
}

// number keys
if (/^[0-9]$/.test(key)) {
    inputDigit(key);
}

// decimal point
else if (key === ".") {
    inputDecimal();
}

// mathematical operators
else if (["+", "-", "*", "/",].includes(key)) {
    chooseOperator(key);
}

// calculate using my enter key or =
else if (key === "Enter" || key === "=") {
    calculate();
}

// delete last digit using Backspace
else if (key === "Backspace") {
    deleteLastDigit();
}

// clear calculator using Escape or Delete
else if (key === "Escape" || key === "Delete") {
    resetCalculator();
}

// alternative keyboard support

document.addEventListener("keydown", (event) => {
    const key = event.key;
})

// for the number keys

if (key >= "0" && key <= "9") {
    inputDigit(key);
}

// for the decimal point

else if ( key === ".") {
    inputDecimal();
}

// for all the mathematical operators

else if (["+", "-", "*", "/"].includes(key)) {
    chooseOperator(key)
} 

// for displaying opertors on screen

const operators = {"+": "+", "-": "\u2212", "*": "\u00d7", "/": "u00f7"};


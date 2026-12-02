
// Get HTML elements

const billInput = document.getElementById("bill");
const peopleInput = document.getElementById("people");
const customTipInput = document.getElementById("custom-tip");

const tipButtons = document.querySelectorAll(".tip-btn");

const tipAmountDisplay = document.getElementById("tip-amount");
const totalAmountDisplay = document.getElementById("total-amount");

const resetButton = document.getElementById("reset-btn");
const peopleError = document.getElementById("people-error");


// Store selected tip percentage

let selectedTip = 0;


// Function to calculate the tip

function calculateTip() {

  // Get input values

  const bill = Number(billInput.value);
  const people = Number(peopleInput.value);

  // Get tip percentage

  const tip = Number(customTipInput.value || selectedTip);

  // Check for empty or invalid values

  if (peopleInput.value !== "" && people <= 0) {

    peopleError.textContent = "Can't be zero";
    peopleInput.parentElement.classList.add("error");

    tipAmountDisplay.textContent = "$0.00";
    totalAmountDisplay.textContent = "$0.00";

    return;
  }

  peopleError.textContent = "";
  peopleInput.parentElement.classList.remove("error");

  if (
    bill < 0 ||
    tip < 0 ||
    people < 0 ||
    !Number.isFinite(bill) ||
    !Number.isFinite(tip) ||
    !Number.isFinite(people) ||
    bill === 0 ||
    people === 0
  ) {

    tipAmountDisplay.textContent = "$0.00";
    totalAmountDisplay.textContent = "$0.00";

    return;
  }


  // Calculate total tip

  const totalTip = bill * (tip / 100);

  // Calculate tip per person

  const tipPerPerson = totalTip / people;

  // Calculate total bill per person

  const totalPerPerson = (bill + totalTip) / people;


  // Display results

  tipAmountDisplay.textContent =
    "$" + tipPerPerson.toFixed(2);

  totalAmountDisplay.textContent =
    "$" + totalPerPerson.toFixed(2);

}


// Handle tip percentage buttons

tipButtons.forEach(function(button) {

  button.addEventListener("click", function() {

    // Remove active class from all buttons

    tipButtons.forEach(function(btn) {
      btn.classList.remove("active");
    });

    // Activate clicked button

    button.classList.add("active");

    // Store selected percentage

    selectedTip = Number(button.dataset.tip);

    // Clear custom input

    customTipInput.value = "";

    // Calculate

    calculateTip();

    resetButton.disabled = false;

  });

});


// Handle custom tip input

customTipInput.addEventListener("input", function() {

  // Remove active class from buttons

  tipButtons.forEach(function(button) {
    button.classList.remove("active");
  });

  // Reset selected tip

  selectedTip = 0;

  calculateTip();

  resetButton.disabled = false;

});


// Listen for bill changes

billInput.addEventListener("input", function() {

  calculateTip();

  resetButton.disabled = false;

});


// Listen for number of people changes

peopleInput.addEventListener("input", function() {

  calculateTip();

  resetButton.disabled = false;

});


// Reset everything

resetButton.addEventListener("click", function() {

  // Clear all inputs

  billInput.value = "";
  peopleInput.value = "";
  customTipInput.value = "";

  // Reset tip percentage

  selectedTip = 0;

  // Remove active button styles

  tipButtons.forEach(function(button) {
    button.classList.remove("active");
  });

  // Reset displayed results

  tipAmountDisplay.textContent = "$0.00";
  totalAmountDisplay.textContent = "$0.00";

  // Clear errors

  peopleError.textContent = "";
  peopleInput.parentElement.classList.remove("error");

  // Disable reset button

  resetButton.disabled = true;

});

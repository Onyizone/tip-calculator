const billInput = document.getElementById("bill");
const peopleInput = document.getElementById("people");
const tipButtons = document.querySelectorAll(".tip-btn");
const customTipInput = document.getElementById("custom-tip");
const tipAmountEl = document.getElementById("tip-amount");
const totalAmountEl = document.getElementById("total-amount");
const resetBtn = document.getElementById("reset");

let bill = 0.0;
let tipPercent = 0;
let people = 1;

// Calculate and update results
function calculateTip() {
  if (people >= 1) {
    const tipAmount = (bill * tipPercent) / 100 / people;
    const total = (bill / people) + tipAmount;
    tipAmountEl.textContent = `$${tipAmount.toFixed(2)}`;
    totalAmountEl.textContent = `$${total.toFixed(2)}`;
  }
}

// Tip button click event
tipButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tipButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    tipPercent = parseFloat(btn.dataset.tip);
    customTipInput.value = "";
    calculateTip();
  });
});

// Custom tip input
customTipInput.addEventListener("input", () => {
  tipPercent = parseFloat(customTipInput.value) || 0;
  tipButtons.forEach((b) => b.classList.remove("active"));
  calculateTip();
});

// Bill input
billInput.addEventListener("input", () => {
  bill = parseFloat(billInput.value) || 0;
  calculateTip();
});

// People input
peopleInput.addEventListener("input", () => {
  people = parseInt(peopleInput.value) || 1;
  calculateTip();
});

// Reset button
resetBtn.addEventListener("click", () => {
  billInput.value = "";
  peopleInput.value = "1";
  customTipInput.value = "";
  tipAmountEl.textContent = "$0.00";
  totalAmountEl.textContent = "$0.00";
  tipButtons.forEach((b) => b.classList.remove("active"));
  bill = 0;
  tipPercent = 0;
  people = 1;
});

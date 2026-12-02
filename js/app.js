const minusBtn = document.getElementById("minus");
const plusBtn = document.getElementById("plus");
const resetBtn = document.getElementById("reset");
const countEl = document.getElementById("count");
const totalEl = document.getElementById("total");
const discountEl = document.getElementById("discount");
const maxMsgEl = document.getElementById("max-msg");

let count = 0;
const price = 18;
const minCount = 0;
const maxCount = 12;
const discountFrom = 6;

function updatePage() {
  countEl.textContent = count;

  let total = count * price;
  if (count >= discountFrom) {
    total = total * 0.9;
    discountEl.style.display = "block";
  } else {
    discountEl.style.display = "none";
  }

  const formattedTotal = Number.isInteger(total) ? total : total.toFixed(1);
  totalEl.textContent = "Total: " + formattedTotal + " lei";

  if (count <= minCount) {
    minusBtn.classList.add("disabled");
  } else {
    minusBtn.classList.remove("disabled");
  }

  if (count >= maxCount) {
    plusBtn.classList.add("disabled");
    maxMsgEl.style.display = "block";
  } else {
    plusBtn.classList.remove("disabled");
    maxMsgEl.style.display = "none";
  }
}

plusBtn.addEventListener("click", function () {
  if (count < maxCount) {
    count = count + 1;
    updatePage();
  }
});

minusBtn.addEventListener("click", function () {
  if (count > minCount) {
    count = count - 1;
    updatePage();
  }
});

resetBtn.addEventListener("click", function () {
  count = minCount;
  updatePage();
});

document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowUp") {
    if (count < maxCount) {
      count = count + 1;
      updatePage();
    }
  } else if (event.key === "ArrowDown") {
    if (count > minCount) {
      count = count - 1;
      updatePage();
    }
  }
});

updatePage();

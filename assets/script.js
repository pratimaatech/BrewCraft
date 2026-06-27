const order = {
  drink: "espresso",
  size: "medium",
  milk: "regular",
  extras: [],
};

const prices = {
  espresso: 2.5,
  latte: 3.8,
  cappuccino: 3.6,
  matcha: 4.0,
  chai: 3.4,
  small: 0.0,
  medium: 0.5,
  large: 1.0,
  extrashot: 0.75,
  vanilla: 0.6,
  caramel: 0.6,
  whipped: 0.5,
  regular: 0.0,
  oat: 0.4,
  almond: 0.5,
  soy: 0.3,
  none: 0.0
};

const drinkColours = {
  espresso: "#1e0c04",
  latte: "#7b4f2e",
  cappuccino: "#b07442",
  matcha: "#4a7c3f",
  chai: "#b5812a",
};

const sizeHeight = {
  small: "40%",
  medium: "65%",
  large: "90%",
};

const extraLabels = {
  extrashot: "Extra Shot",
  vanilla: "Vanilla Syrup",
  caramel: "Caramel Syrup",
  whipped: "Whipped Cream",
};


const cup = document.getElementById("cup");
const summary = document.getElementById("summary");

function updateCup() {
  cup.style.setProperty("--fill-colour", drinkColours[order.drink]);
  cup.style.setProperty("--fill-height", sizeHeight[order.size]);

  ["extrashot", "vanilla", "caramel", "whipped"].forEach((extra) => {
    document
      .getElementById("badge-" + extra)
      .classList.toggle("visible", order.extras.includes(extra));
  });
}

function updateSummary() {
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const milkLabel =
    order.milk === "none" ? "No Milk" : cap(order.milk) + " Milk";

  let total = prices[order.drink] + prices[order.size] + prices[order.milk];
  order.extras.forEach((e) => {
    total += prices[e];
  });

  const extraRows = order.extras
    .map(
      (e) => `
      <div class="summary-row">
        <span>${extraLabels[e]}</span>
        <span>+$${prices[e].toFixed(2)}</span>
      </div>`,
    )
    .join("");

  summary.innerHTML = `
    <h3>Your Order</h3>
    <div class="summary-row">
      <span>${cap(order.drink)}</span>
      <span>$${prices[order.drink].toFixed(2)}</span>
    </div>
    <div class="summary-row">
      <span>${cap(order.size)}</span>
      <span>${prices[order.size] > 0 ? "+$" + prices[order.size].toFixed(2) : "—"}</span>
    </div>
    <div class="summary-row">
      <span>${milkLabel}</span>
      <span>${prices[order.milk] > 0 ? "+$" + prices[order.milk].toFixed(2) : "—"}</span>
    </div>
    ${extraRows}
    <hr class="summary-divider" />
    <div class="summary-total">
      <span>Total</span>
      <span>$${total.toFixed(2)}</span>
    </div>
  `;
}

document.querySelectorAll('input[name="drink"]').forEach((input) => {
  input.addEventListener("change", function () {
    order.drink = this.value;
    console.log(order);
    updateCup();
    updateSummary();
  });
});

document.querySelectorAll('input[name="size"]').forEach((input) => {
  input.addEventListener("change", function () {
    order.size = this.value;
    console.log(order);
    updateCup();
    updateSummary();
  });
});

document.querySelectorAll('input[name="milk"]').forEach((input) => {
  input.addEventListener("change", function () {
    order.milk = this.value;
    updateCup();
    updateSummary();
  });
});

document.querySelectorAll('input[name="extras"]').forEach((input) => {
  input.addEventListener("change", function () {
    if (this.checked) {
      order.extras.push(this.value);
    } else {
      const i = order.extras.indexOf(this.value);
      order.extras.splice(i, 1);
    }
    console.log(order);
    updateCup();
    updateSummary();
  });
});

document.querySelectorAll('input[name="drink"]').forEach((i) => i.checked = i.value === order.drink);
document.querySelectorAll('input[name="size"]').forEach((i) => i.checked = i.value === order.size);
document.querySelectorAll('input[name="milk"]').forEach((i) => i.checked = i.value === order.milk);
document.querySelectorAll('input[name="extras"]').forEach((i) => i.checked = false);

updateCup();
updateSummary();


const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

const menuBtn2 = document.getElementById("menu-button");
const panelContent = document.getElementById("panel-content");

menuBtn2.addEventListener("click", () => {

    panelContent.classList.toggle("hide");

   if (panelContent.classList.contains("hide")) {
    menuBtn2.innerHTML = '<i class="fa-solid fa-chevron-down"></i> ';
} else {
    menuBtn2.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
}

});


const slides = document.getElementById("slides");
const cards = document.querySelectorAll(".coffee-card");

let current = 0;
const visibleCards = 4;

document.querySelector(".next").onclick = () => {

    if(current < cards.length - visibleCards){

        current++;

        slides.style.transform = `translateX(-${current*25}%)`;

    }

}

document.querySelector(".prev").onclick = () => {

    if(current > 0){

        current--;

        slides.style.transform = `translateX(-${current*25}%)`;

    }

}

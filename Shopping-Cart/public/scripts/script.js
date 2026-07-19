const cartContainer = document.getElementById("cart-container");
const productsContainer = document.getElementById("products-container");
const dessertCards = document.getElementById("dessert-card-container");
const cartBtn = document.getElementById("cart-btn");
const cartOverlay = document.getElementById("cart-overlay");
const clearCartBtn = document.getElementById("clear-cart-btn");
const totalNumberOfItems = document.getElementById("total-items");
const cartSubTotal = document.getElementById("subtotal");
const cartTaxes = document.getElementById("taxes");
const cartTotal = document.getElementById("total");
const showHideCartSpan = document.getElementById("show-hide-cart");
const cartBadge = document.getElementById("cart-badge");
let isCartShowing = false;

class Dessert {
  constructor(id, name, price, category) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
  }
}

const products = [
  new Dessert(1, "Vanilla Cupcakes (6 Pack)", 12.99, "Cupcake"),
  new Dessert(2, "French Macaron", 3.99, "Macaron"),
  new Dessert(3, "Pumpkin Cupcake", 3.99, "Cupcake"),
  new Dessert(4, "Chocolate Cupcake", 5.99, "Cupcake"),
  new Dessert(5, "Chocolate Pretzels (4 Pack)", 10.99, "Pretzel"),
  new Dessert(6, "Strawberry Ice Cream", 2.99, "Ice Cream"),
  new Dessert(7, "Chocolate Macarons (4 Pack)", 9.99, "Macaron"),
  new Dessert(8, "Strawberry Pretzel", 4.99, "Pretzel"),
  new Dessert(9, "Butter Pecan Ice Cream", 2.99, "Ice Cream"),
  new Dessert(10, "Rocky Road Ice Cream", 2.99, "Ice Cream"),
  new Dessert(11, "Vanilla Macarons (5 Pack)", 11.99, "Macaron"),
  new Dessert(12, "Lemon Cupcakes (4 Pack)", 12.99, "Cupcake"),
];

products.forEach(({ name, id, price, category }) => {
  dessertCards.innerHTML += `
      <div class="dessert-card" data-category="${category}">
        <span class="card-category-tag">${category}</span>
        <h2>${name}</h2>
        <p class="dessert-price">$${price.toFixed(2)}</p>
        <button
          id="${id}"
          class="btn add-to-cart-btn">
          <span class="btn-label">Add to cart</span>
          <span class="btn-check">Added ✓</span>
        </button>
      </div>
    `;
});

class ShoppingCart {
  constructor() {
    this.items = [];
    this.total = 0;
    this.taxRate = 8.25;
  }

  addItem(id, products) {
    const product = products.find((item) => item.id === id);
    const { name, price } = product;

    const emptyMessage = productsContainer.querySelector(".empty-ticket");
    if (emptyMessage) emptyMessage.remove();

    this.items.push(product);

    const totalCountPerProduct = {};
    this.items.forEach((dessert) => {
      totalCountPerProduct[dessert.id] =
        (totalCountPerProduct[dessert.id] || 0) + 1;
    });

    const currentProductCount = totalCountPerProduct[product.id];
    const currentProductCountSpan = document.getElementById(
      `product-count-for-id${id}`,
    );

    currentProductCount > 1
      ? (currentProductCountSpan.textContent = `${currentProductCount}x`)
      : (productsContainer.innerHTML += `
      <div id="dessert${id}" class="product">
        <p>
          <span class="product-count" id="product-count-for-id${id}"></span>${name}
        </p>
        <p>$${price.toFixed(2)}</p>
      </div>
      `);
  }

  getCounts() {
    return this.items.length;
  }

  clearCart() {
    if (!this.items.length) {
      alert("Your shopping cart is already empty");
      return;
    }

    const isCartCleared = confirm(
      "Are you sure you want to clear all items from your shopping cart?",
    );

    if (isCartCleared) {
      this.items = [];
      this.total = 0;
      productsContainer.innerHTML = `<p class="empty-ticket">Your ticket is empty — pick something sweet.</p>`;
      totalNumberOfItems.textContent = 0;
      cartSubTotal.textContent = "$0.00";
      cartTaxes.textContent = "$0.00";
      cartTotal.textContent = "$0.00";
      updateCartBadge(0);
    }
  }

  calculateTaxes(amount) {
    return parseFloat(((this.taxRate / 100) * amount).toFixed(2));
  }

  calculateTotal() {
    const subTotal = this.items.reduce((total, item) => total + item.price, 0);
    const tax = this.calculateTaxes(subTotal);
    this.total = subTotal + tax;
    cartSubTotal.textContent = `$${subTotal.toFixed(2)}`;
    cartTaxes.textContent = `$${tax.toFixed(2)}`;
    cartTotal.textContent = `$${this.total.toFixed(2)}`;
    return this.total;
  }
}

function updateCartBadge(count) {
  cartBadge.textContent = count;
  cartBadge.hidden = count === 0;
  // restart the pop animation
  cartBadge.classList.remove("badge-pop");
  void cartBadge.offsetWidth;
  cartBadge.classList.add("badge-pop");
}

function bumpCartButton() {
  cartBtn.classList.remove("bump");
  void cartBtn.offsetWidth;
  cartBtn.classList.add("bump");
}

const cart = new ShoppingCart();
const addToCartBtns = document.getElementsByClassName("add-to-cart-btn");

[...addToCartBtns].forEach((btn) => {
  btn.addEventListener("click", (event) => {
    const clickedBtn = event.currentTarget;
    cart.addItem(Number(clickedBtn.id), products);
    totalNumberOfItems.textContent = cart.getCounts();
    cart.calculateTotal();

    updateCartBadge(cart.getCounts());
    bumpCartButton();

    clickedBtn.classList.add("added");
    setTimeout(() => clickedBtn.classList.remove("added"), 900);
  });
});

function setCartOpen(open) {
  isCartShowing = open;
  showHideCartSpan.textContent = isCartShowing ? "Hide" : "Show";
  cartContainer.classList.toggle("cart-open", isCartShowing);
  cartContainer.setAttribute("aria-hidden", String(!isCartShowing));
  cartOverlay.classList.toggle("active", isCartShowing);
}

cartBtn.addEventListener("click", () => setCartOpen(!isCartShowing));
cartOverlay.addEventListener("click", () => setCartOpen(false));

clearCartBtn.addEventListener("click", cart.clearCart.bind(cart));

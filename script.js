// Product Data
const products = [
  { id: 1, name: "Product 1", price: 100, image: "images/product1.jpg" },
  { id: 2, name: "Product 2", price: 150, image: "images/product2.jpg" },
  { id: 3, name: "Product 3", price: 200, image: "images/product3.jpg" }
];

let cart = [];

// Render Products
const productList = document.getElementById("product-list");
products.forEach(p => {
  let div = document.createElement("div");
  div.classList.add("product");
  div.innerHTML = `
    <img src="${p.image}" alt="${p.name}">
    <h3>${p.name}</h3>
    <p>Price: $${p.price}</p>
    <button onclick="addToCart(${p.id})">Add to Cart</button>
  `;
  productList.appendChild(div);
});

// Add to Cart
function addToCart(id) {
  let product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

// Update Cart
function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  cartCount.innerText = cart.length;

  cartItems.innerHTML = "";
  if (cart.length === 0) {
    cartItems.innerHTML = "<p>No items in cart.</p>";
    return;
  }

  cart.forEach((item, index) => {
    let div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <span>${item.name} - $${item.price}</span>
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
    cartItems.appendChild(div);
  });
}

// Remove from Cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

const API_URL = "https://fakestoreapi.com/products";

let products = [];
let filteredProducts = [];
let cartCount = 0;

// Fetch Products
async function fetchProducts() {
  try {
    document.getElementById("loader").style.display = "block";

    const res = await fetch(API_URL);
    const data = await res.json();

    products = data;
    filteredProducts = data;

    renderProducts(data);
    loadCategories(data);

  } catch (error) {
    document.getElementById("loader").innerText = "Failed to load products!";
  } finally {
    document.getElementById("loader").style.display = "none";
  }
}

// Render Products
function renderProducts(data) {
  const container = document.getElementById("product-list");
  container.innerHTML = "";

  data.forEach(product => {
    container.innerHTML += `
      <div class="col-md-3 mb-4">
        <div class="card p-2">
          <img src="${product.image}" class="card-img-top">
          <div class="card-body">
            <h6>${product.title.substring(0, 30)}</h6>
            <p>$${product.price}</p>
            <button class="btn btn-primary btn-sm" onclick="showDetails(${product.id})">View</button>
            <button class="btn btn-success btn-sm" onclick="addToCart()">Add</button>
          </div>
        </div>
      </div>
    `;
  });
}

// Categories
function loadCategories(data) {
  const categories = [...new Set(data.map(p => p.category))];
  const dropdown = document.getElementById("categoryFilter");

  categories.forEach(cat => {
    dropdown.innerHTML += `<option value="${cat}">${cat}</option>`;
  });
}

// Filter
document.getElementById("categoryFilter").addEventListener("change", function () {
  const value = this.value;

  if (value === "all") {
    filteredProducts = products;
  } else {
    filteredProducts = products.filter(p => p.category === value);
  }

  renderProducts(filteredProducts);
});

// Search
document.getElementById("search").addEventListener("input", function () {
  const value = this.value.toLowerCase();

  const result = filteredProducts.filter(p =>
    p.title.toLowerCase().includes(value)
  );

  renderProducts(result);
});

// Sorting
document.getElementById("sortPrice").addEventListener("change", function () {
  const value = this.value;

  let sorted = [...filteredProducts];

  if (value === "low") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (value === "high") {
    sorted.sort((a, b) => b.price - a.price);
  }

  renderProducts(sorted);
});

// Cart
function addToCart() {
  cartCount++;
  document.getElementById("cart-count").innerText = cartCount;
}

// Modal
function showDetails(id) {
  const product = products.find(p => p.id === id);

  document.getElementById("modal-title").innerText = product.title;
  document.getElementById("modal-img").src = product.image;
  document.getElementById("modal-desc").innerText = product.description;
  document.getElementById("modal-price").innerText = product.price;

  new bootstrap.Modal(document.getElementById("productModal")).show();
}

// Init
fetchProducts();
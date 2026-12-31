// ============================================================
// NOVA STORE - PRODUCT DATA
// Add, edit or remove products from this array.
// Each product is an object with its own properties.
// ============================================================
const products = [
  { id: 1, name: "Studio Wireless Headphones", category: "Electronics", price: 12999, oldPrice: 15999, rating: 4.9, reviews: 128, badge: "BESTSELLER", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85", description: "Immersive sound with a comfortable over-ear fit.", featured: true },
  { id: 2, name: "Minimal Everyday Watch", category: "Accessories", price: 8499, oldPrice: 9999, rating: 4.8, reviews: 86, badge: "POPULAR", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85", description: "A clean, timeless watch for every occasion.", featured: true },
  { id: 3, name: "Classic White Sneakers", category: "Fashion", price: 6999, oldPrice: 7999, rating: 4.7, reviews: 94, badge: "NEW", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85", description: "Everyday comfort with a crisp, modern look.", featured: true },
  { id: 4, name: "Ceramic Table Lamp", category: "Home", price: 5499, oldPrice: null, rating: 4.6, reviews: 52, badge: "", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85", description: "Soft ambient lighting for your favorite corner.", featured: true },
  { id: 5, name: "Everyday Smart Speaker", category: "Electronics", price: 9999, oldPrice: 11999, rating: 4.8, reviews: 73, badge: "SALE", image: "https://images.unsplash.com/photo-1589003077984-894e133dabb5?auto=format&fit=crop&w=700&q=85", description: "Compact speaker, room-filling sound.", featured: true },
  { id: 6, name: "Essential Canvas Backpack", category: "Fashion", price: 4299, oldPrice: null, rating: 4.5, reviews: 41, badge: "", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85", description: "A versatile carry-all for work and weekends.", featured: false },
  { id: 7, name: "Modern Desk Chair", category: "Home", price: 18999, oldPrice: 21999, rating: 4.7, reviews: 37, badge: "LIMITED", image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=700&q=85", description: "Thoughtful comfort for your productive hours.", featured: false },
  { id: 8, name: "Polarized Everyday Shades", category: "Accessories", price: 3599, oldPrice: null, rating: 4.6, reviews: 65, badge: "", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85", description: "An easy finishing touch with UV protection.", featured: false },
  { id: 9, name: "Portable Digital Camera", category: "Electronics", price: 24999, oldPrice: 27999, rating: 4.9, reviews: 29, badge: "TOP RATED", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=85", description: "Capture the little moments in beautiful detail.", featured: false },
  { id: 10, name: "Soft Knit Throw Blanket", category: "Home", price: 3899, oldPrice: null, rating: 4.4, reviews: 33, badge: "", image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=700&q=85", description: "A cozy layer for slow mornings and quiet nights.", featured: false },
  { id: 11, name: "Classic Leather Wallet", category: "Accessories", price: 2799, oldPrice: 3299, rating: 4.5, reviews: 58, badge: "SALE", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=85", description: "Slim profile, practical everyday organization.", featured: false },
  { id: 12, name: "Relaxed Cotton Hoodie", category: "Fashion", price: 4999, oldPrice: null, rating: 4.7, reviews: 47, badge: "NEW", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=85", description: "A soft essential made for off-duty comfort.", featured: false }
];

// Cart is also stored as product IDs and quantities.
let cart = JSON.parse(localStorage.getItem("novaCart")) || [];
let activeCategory = "All";
let searchTerm = "";
let sortMode = "featured";

const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");
const money = amount => `Rs. ${amount.toLocaleString("en-PK")}`;

function renderProducts() {
  let visibleProducts = products.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  if (sortMode === "low") visibleProducts.sort((a, b) => a.price - b.price);
  if (sortMode === "high") visibleProducts.sort((a, b) => b.price - a.price);
  if (sortMode === "rating") visibleProducts.sort((a, b) => b.rating - a.rating);
  if (sortMode === "featured") visibleProducts.sort((a, b) => Number(b.featured) - Number(a.featured));

  document.getElementById("resultsCount").textContent = `Showing ${visibleProducts.length} of ${products.length} products`;
  document.getElementById("emptyState").classList.toggle("hidden", visibleProducts.length !== 0);
  productGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        <button class="quick-add" data-add="${product.id}">Add to bag +</button>
      </div>
      <div class="product-info">
        <div class="product-meta"><span>${product.category}</span><span class="rating">★ ${product.rating} <span style="color:#a2aaa4">(${product.reviews})</span></span></div>
        <h3>${product.name}</h3>
        <div class="product-bottom"><div><span class="price">${money(product.price)}</span>${product.oldPrice ? `<span class="old-price">${money(product.oldPrice)}</span>` : ""}</div><button class="heart-btn" aria-label="Save ${product.name}" data-wish="${product.id}"><i data-lucide="heart"></i></button></div>
      </div>
    </article>`).join("");
  refreshIcons();
}

function saveCart() {
  localStorage.setItem("novaCart", JSON.stringify(cart));
  renderCart();
}

function addToCart(id) {
  const item = cart.find(entry => entry.id === id);
  if (item) item.quantity++;
  else cart.push({ id, quantity: 1 });
  saveCart();
  showToast("Added to your bag");
}

function updateQuantity(id, change) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== id);
  saveCart();
}

function renderCart() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => {
    const product = products.find(p => p.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartEmpty").classList.toggle("hidden", cart.length > 0);
  document.getElementById("cartSummary").classList.toggle("hidden", cart.length === 0);
  document.getElementById("cartItems").innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return "";
    return `<div class="cart-row">
      <img src="${product.image}" alt="${product.name}">
      <div><h4>${product.name}</h4><small>${money(product.price)}</small>
        <div class="qty-control"><button data-qty="${product.id}" data-change="-1">−</button><span>${item.quantity}</span><button data-qty="${product.id}" data-change="1">+</button></div>
        <button class="remove-btn" data-remove="${product.id}">Remove</button>
      </div><strong>${money(product.price * item.quantity)}</strong>
    </div>`;
  }).join("");
  document.getElementById("cartSubtotal").textContent = money(subtotal);
  document.getElementById("modalTotal").textContent = money(subtotal);
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
  document.body.style.overflow = "";
}
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}
function refreshIcons() {
  if (window.lucide) lucide.createIcons();
}

// Product grid interactions (event delegation)
productGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const wishButton = event.target.closest("[data-wish]");
  if (addButton) addToCart(Number(addButton.dataset.add));
  if (wishButton) {
    wishButton.classList.toggle("saved");
    showToast(wishButton.classList.contains("saved") ? "Saved to your wishlist" : "Removed from wishlist");
  }
});

document.getElementById("categoryTabs").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll("#categoryTabs button").forEach(btn => btn.classList.toggle("active", btn === button));
  renderProducts();
});
document.querySelectorAll("[data-category-link]").forEach(link => link.addEventListener("click", () => {
  activeCategory = link.dataset.categoryLink;
  document.querySelectorAll("#categoryTabs button").forEach(btn => btn.classList.toggle("active", btn.dataset.category === activeCategory));
  renderProducts();
}));
document.getElementById("searchInput").addEventListener("input", event => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
});
document.getElementById("sortSelect").addEventListener("change", event => {
  sortMode = event.target.value;
  renderProducts();
});
document.getElementById("clearFilters").addEventListener("click", () => {
  activeCategory = "All"; searchTerm = ""; sortMode = "featured";
  document.getElementById("searchInput").value = "";
  document.getElementById("sortSelect").value = "featured";
  document.querySelectorAll("#categoryTabs button").forEach(btn => btn.classList.toggle("active", btn.dataset.category === "All"));
  renderProducts();
});
document.getElementById("cartTrigger").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("continueShopping").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.getElementById("cartItems").addEventListener("click", event => {
  const qtyButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");
  if (qtyButton) updateQuantity(Number(qtyButton.dataset.qty), Number(qtyButton.dataset.change));
  if (removeButton) {
    cart = cart.filter(item => item.id !== Number(removeButton.dataset.remove));
    saveCart();
  }
});

const checkoutModal = document.getElementById("checkoutModal");
document.getElementById("checkoutBtn").addEventListener("click", () => {
  checkoutModal.classList.remove("hidden");
});
document.getElementById("closeModal").addEventListener("click", () => checkoutModal.classList.add("hidden"));
document.getElementById("finishDemo").addEventListener("click", () => {
  checkoutModal.classList.add("hidden");
  closeCart();
  showToast("Demo checkout complete — no order was placed");
});

document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("newsletterMessage").textContent = "Thanks for subscribing! (Demo)";
  document.getElementById("emailInput").value = "";
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.querySelector(".nav").classList.toggle("open");
});
document.querySelector(".search-toggle").addEventListener("click", () => {
  document.getElementById("searchInput").focus();
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
});

renderProducts();
renderCart();
refreshIcons();

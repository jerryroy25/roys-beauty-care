const WHATSAPP_NUMBER = "2347084105372";

const PRODUCTS = [
  {
    id: "organic-shampoo",
    name: "Organic Hair Shampoo",
    category: "cleansing",
    categoryLabel: "Cleansing & Prep",
    image: "assets/product-shampoo.jpg",
    description:
      "A gentle cleansing product enriched with natural extracts to remove residue buildup and leave hair feeling cleaner, softer, and more manageable.",
    tags: ["Buildup Removal", "Soft & Clean", "Kids & Adults"],
  },
  {
    id: "antidandruff-conditioner",
    name: "Anti-Dandruff Hair Conditioner",
    category: "scalp",
    categoryLabel: "Scalp & Conditioning",
    image: "assets/product-conditioner.jpg",
    description:
      "Refreshes and conditions both scalp and hair, helping manage dryness while supporting softer, shinier, easier-to-detangle strands.",
    tags: ["Scalp Refresh", "Moisture", "Shine"],
  },
  {
    id: "ambunu-powder",
    name: "Ambunu Powder",
    category: "cleansing",
    categoryLabel: "Herbal Steam Treatment",
    image: "assets/product-ambunu.jpg",
    description:
      "A plant-based hair steaming treatment for natural and relaxed hair—ideal where dryness, difficult detangling, and breakage are concerns.",
    tags: ["Steaming", "Natural & Relaxed", "Detangling"],
  },
  {
    id: "magic-agboh",
    name: "Magic Natural Herbal Anti-Breakage (Agboh)",
    category: "growth",
    categoryLabel: "Strength & Protection",
    image: "assets/product-agboh.jpg",
    description:
      "Herbal-inspired hair care treatment designed to deeply nourish and help protect vulnerable strands against breakage and shedding.",
    tags: ["Anti-Breakage", "Herbal Care", "Strength"],
  },
  {
    id: "magic-hair-cream",
    name: "Magic Anti-Dandruff Hair Cream",
    category: "scalp",
    categoryLabel: "Scalp & Daily Care",
    image: "assets/product-hair-cream.jpg",
    description:
      "A soothing hair cream formulated for scalp and hair care, especially for customers experiencing dryness, dandruff, and scalp discomfort.",
    tags: ["Anti-Dandruff", "Itchy Scalp", "Daily Moisture"],
  },
  {
    id: "essential-growth-oil",
    name: "Essential Hair Growth Oil",
    category: "growth",
    categoryLabel: "Nourish & Seal",
    image: "assets/product-growth-oil.jpg",
    description:
      "A nourishing hair oil designed to support hair maintenance, reduce breakage, help manage split ends, and keep hair conditioned.",
    tags: ["Growth Support", "Split Ends", "Scalp Massage"],
  },
  {
    id: "magic-herbal-butter",
    name: "Magic Herbal Hair Butter",
    category: "growth",
    categoryLabel: "Softening & Styling",
    image: "assets/product-butter.jpg",
    description:
      "A rich herbal hair butter that nourishes, conditions, softens, and improves manageability—making detangling and styling effortless.",
    tags: ["Deep Moisture", "Easy Styling", "Softening"],
  },
];

const PACKAGES = [
  {
    id: "pkg-kids",
    name: "Children's Hair Care Package",
    categoryLabel: "Family & Kids",
    images: ["assets/product-shampoo.jpg", "assets/product-butter.jpg"],
    description:
      "Gentle, practical essentials for mothers and caregivers to soften children's hair, ease detangling, and keep wash days tear-free.",
    tags: ["Gentle", "Easy Detangling"],
  },
  {
    id: "pkg-antilice",
    name: "Anti-Lice & Anti-Dandruff Package",
    categoryLabel: "Scalp Therapy",
    images: ["assets/product-conditioner.jpg", "assets/product-hair-cream.jpg"],
    description:
      "Targeted scalp-cleansing and conditioning combo to soothe itching, clear flakes, and restore scalp comfort.",
    tags: ["Scalp Relief", "Flake Control"],
  },
  {
    id: "pkg-revitalize",
    name: "Hair Therapy & Revitalization Package",
    categoryLabel: "Repair & Steam",
    images: ["assets/product-ambunu.jpg", "assets/product-agboh.jpg", "assets/product-growth-oil.jpg"],
    description:
      "Combines Ambunu steaming with herbal anti-breakage care and growth oil to rescue dry, brittle, or overworked hair.",
    tags: ["Deep Repair", "Breakage Control"],
  },
  {
    id: "pkg-full-bundle",
    name: "Full 7-Piece Hair Care Bundle",
    categoryLabel: "Complete System",
    images: ["assets/products-display.jpg"],
    description:
      "All seven core Roy's Beauty Care products in one complete routine—from wash day cleansing to daily sealing and styling.",
    tags: ["Best Value", "All 7 Products"],
  },
];

let cart = JSON.parse(localStorage.getItem("roys_beauty_cart") || "[]");
let activeFilter = "all";

const productsGrid = document.getElementById("productsGrid");
const packagesGrid = document.getElementById("packagesGrid");
const cartBadge = document.getElementById("cartBadge");
const cartDrawer = document.getElementById("cartDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const copyFeedback = document.getElementById("copyFeedback");

function saveCart() {
  localStorage.setItem("roys_beauty_cart", JSON.stringify(cart));
  updateCartUI();
}

function addToCart(item) {
  const existing = cart.find((c) => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: item.id, name: item.name, categoryLabel: item.categoryLabel, qty: 1 });
  }
  saveCart();
}

function updateQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((c) => c.id !== id);
  }
  saveCart();
}

function renderProducts() {
  const filtered =
    activeFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

  productsGrid.innerHTML = filtered
    .map(
      (p) => `
    <article class="product-card">
      <div>
        <div class="product-img-wrap">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
        </div>
        <div class="product-category">${p.categoryLabel}</div>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="tag-list">
          ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>
      <button class="btn btn-outline btn-full btn-sm add-product-btn" data-id="${p.id}">
        + Add to Bag
      </button>
    </article>
  `
    )
    .join("");
}

function renderPackages() {
  packagesGrid.innerHTML = PACKAGES.map(
    (pkg) => `
    <article class="package-card">
      <div>
        <div class="package-collage count-${pkg.images.length}">
          ${pkg.images
            .map((src) => `<img src="${src}" alt="${pkg.name}" loading="lazy" />`)
            .join("")}
        </div>
        <div class="product-category">${pkg.categoryLabel}</div>
        <h3>${pkg.name}</h3>
        <p>${pkg.description}</p>
        <div class="tag-list">
          ${pkg.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>
      <button class="btn btn-primary btn-full btn-sm add-package-btn" data-id="${pkg.id}">
        + Add Package to Bag
      </button>
    </article>
  `
  ).join("");
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  cartBadge.textContent = totalCount;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart">
        <p>Your hair care bag is empty.</p>
        <p style="font-size:0.85rem; margin-top:0.5rem;">Add any of our 7 core products or care packages to build your WhatsApp order.</p>
      </div>
    `;
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>${item.categoryLabel}</span>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity">−</button>
        <span>${item.qty}</span>
        <button class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
      </div>
    </div>
  `
    )
    .join("");
}

function openDrawer() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  drawerBackdrop.classList.remove("hidden");
}

function closeDrawer() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  drawerBackdrop.classList.add("hidden");
}

function buildOrderMessage() {
  const name = document.getElementById("orderCustomerName").value.trim() || "Customer";
  const city = document.getElementById("orderDeliveryCity").value.trim() || "Not specified";
  const lines = cart.map((item, idx) => `${idx + 1}. ${item.name} (x${item.qty})`);
  return [
    `Hello Roy's Beauty Care!`,
    `I would like to place an order:`,
    ``,
    ...lines,
    ``,
    `Name: ${name}`,
    `Delivery Location: ${city}`,
    `Please share total price and payment/delivery details.`,
  ].join("\n");
}

// Event Listeners
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderProducts();
  });
});

productsGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-product-btn");
  if (!btn) return;
  const product = PRODUCTS.find((p) => p.id === btn.dataset.id);
  if (product) {
    addToCart(product);
    openDrawer();
  }
});

packagesGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-package-btn");
  if (!btn) return;
  const pkg = PACKAGES.find((p) => p.id === btn.dataset.id);
  if (pkg) {
    addToCart(pkg);
    openDrawer();
  }
});

document.getElementById("addFullRoutineBtn").addEventListener("click", () => {
  PRODUCTS.forEach((p) => addToCart(p));
  openDrawer();
});

cartItemsContainer.addEventListener("click", (e) => {
  const btn = e.target.closest(".qty-btn");
  if (!btn) return;
  const delta = btn.dataset.action === "inc" ? 1 : -1;
  updateQty(btn.dataset.id, delta);
});

document.getElementById("openCartBtn").addEventListener("click", openDrawer);
document.getElementById("closeCartBtn").addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);

document.getElementById("whatsappOrderBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    copyFeedback.textContent = "Please add at least one product first.";
    return;
  }
  const msg = encodeURIComponent(buildOrderMessage());
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener");
});

document.getElementById("copyOrderBtn").addEventListener("click", async () => {
  if (cart.length === 0) {
    copyFeedback.textContent = "Your bag is empty.";
    return;
  }
  try {
    await navigator.clipboard.writeText(buildOrderMessage());
    copyFeedback.textContent = "Order summary copied! You can paste it into WhatsApp or SMS.";
  } catch {
    copyFeedback.textContent = "Could not copy automatically—use the WhatsApp button above.";
  }
});

// Booking Form
const bookingForm = document.getElementById("bookingForm");
const bookingConfirmation = document.getElementById("bookingConfirmation");
const bookingSummaryText = document.getElementById("bookingSummaryText");
const bookingWhatsappLink = document.getElementById("bookingWhatsappLink");

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("bookName").value.trim();
  const phone = document.getElementById("bookPhone").value.trim();
  const date = document.getElementById("bookDate").value;
  const service = document.getElementById("bookService").value;
  const location = document.querySelector('input[name="bookLocation"]:checked').value;
  const notes = document.getElementById("bookNotes").value.trim();

  const summary = `${name} — ${service} (${location}) on ${date}.`;
  bookingSummaryText.textContent = summary;

  const waText = [
    `Hello Roy's Beauty Care! I'd like to book a salon appointment:`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Service: ${service}`,
    `Location: ${location}`,
    `Preferred Date: ${date}`,
    notes ? `Notes: ${notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  bookingWhatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
  bookingForm.classList.add("hidden");
  bookingConfirmation.classList.remove("hidden");
  document.getElementById("booking").scrollIntoView({ behavior: "smooth", block: "center" });
});

document.getElementById("resetBookingBtn").addEventListener("click", () => {
  bookingForm.reset();
  bookingConfirmation.classList.add("hidden");
  bookingForm.classList.remove("hidden");
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");

mobileMenuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// Initialize
renderProducts();
renderPackages();
updateCartUI();

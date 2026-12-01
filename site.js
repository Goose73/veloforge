// VeloForge site features
// Small JavaScript file for the menu, shop filters, basket and demo form.

// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuButton && mainNav) {
  menuButton.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

// Example products (the same items shown on the Shop page)
const products = {
  helmet: { name: "Road Cycling Helmet", price: 34.99, photo: "helmet.jpg" },
  pedals: { name: "Flat MTB Pedals", price: 24.99, photo: "pedals.jpg" },
  tyres: { name: "Gravel Tyre", price: 29.99, photo: "tyres.jpg" },
  gloves: { name: "Cycling Gloves", price: 12.99, photo: "gloves.jpg" },
  "bottle-cage": { name: "Bottle Cage", price: 8.99, photo: "bottle-cage.jpg" },
  lights: { name: "Lezyne Mega Drive 2400+ Front Light", price: 99.99, photo: "lights.jpg" },
  "rear-light": { name: "Lezyne Strip Pro Ai Alert 400+ Rear Light", price: 49.99, photo: "rear-light.jpg" },
  "light-set": { name: "Lezyne Hecto Drive / Femto Light Set", price: 39.99, photo: "light-set.jpg" },
  "pocket-pump": { name: "Lezyne Pocket Drive Mini Pump", price: 24.99, photo: "pocket-pump.jpg" },
  "floor-pump": { name: "Lezyne Sport Floor Drive Pump", price: 39.99, photo: "floor-pump.jpg" },
  "mtb-pump": { name: "Lezyne Pocket Drive HV Pump", price: 27.99, photo: "mtb-pump.jpg" },
  "multi-tool": { name: "Lezyne V Pro 17 Multitool", price: 29.99, photo: "multi-tool.jpg" },
  "torque-tool": { name: "Lezyne Pocket Torque Drive", price: 49.99, photo: "torque-tool.jpg" },
  "tyre-levers": { name: "Lezyne Power Tyre Levers", price: 5.99, photo: "tyre-levers.jpg" },
  "tubeless-kit": { name: "Lezyne Pro Tubeless Repair Kit", price: 24.99, photo: "tubeless-kit.jpg" },
  "saddle-bag": { name: "Lezyne Road Caddy Saddle Bag", price: 19.99, photo: "saddle-bag.jpg" },
  "frame-bag": { name: "Lezyne Frame Caddy Bag", price: 39.99, photo: "frame-bag.jpg" },
  "top-tube-bag": { name: "Lezyne Aero Energy Caddy", price: 24.99, photo: "top-tube-bag.jpg" },
  "bottle": { name: "Muc-Off Elite Fly Water Bottle", price: 9.99, photo: "bottle.jpg" },
  "bike-cleaner": { name: "Muc-Off Bike Cleaner", price: 11.99, photo: "bike-cleaner.jpg" },
  "chain-cleaner": { name: "Muc-Off Bio Chain Cleaner 400ml", price: 12.99, photo: "chain-cleaner.jpg" },
  "brush-set": { name: "Muc-Off Premium Brush Set", price: 19.99, photo: "brush-set.jpg" },
  "sealant": { name: "Muc-Off Road and Gravel Tubeless Sealant", price: 14.99, photo: "sealant.jpg" },
  "valves": { name: "Muc-Off V2 Tubeless Valves", price: 24.99, photo: "valves.jpg" },
  "jersey": { name: "Muc-Off Short Sleeve Rider Jersey", price: 39.99, photo: "jersey.jpg" },
  "mtb-shorts": { name: "Muc-Off Mountain Bike Shorts", price: 49.99, photo: "mtb-shorts.jpg" },
  "socks": { name: "Muc-Off Bolt Cycling Socks", price: 12.99, photo: "socks.jpg" },
  "bar-tape": { name: "Wolf Tooth Supple Lite Bar Tape", price: 29.99, photo: "bar-tape.jpg" },
  "grips": { name: "Wolf Tooth Karv Grips V2", price: 24.99, photo: "grips.jpg" },
  "clipless-pedals": { name: "Wolf Tooth DEL Gravel Clipless Pedals", price: 129.99, photo: "clipless-pedals.jpg" },
  "flat-trail-pedals": { name: "Wolf Tooth Waveform Flat Pedals", price: 79.99, photo: "flat-trail-pedals.jpg" },
  "chainring": { name: "Wolf Tooth 104 BCD Chainring", price: 49.99, photo: "chainring.jpg" },
  "seat-clamp": { name: "Wolf Tooth Dual Bolt Seatpost Clamp", price: 24.99, photo: "seat-clamp.jpg" }
};

function pounds(number) {
  return "£" + number.toFixed(2);
}

let basket = {};
try {
  basket = JSON.parse(localStorage.getItem("veloforgeBasket") || "{}");
  if (!basket || typeof basket !== "object" || Array.isArray(basket)) basket = {};
} catch (error) {
  basket = {};
}

function saveBasket() {
  try {
    localStorage.setItem("veloforgeBasket", JSON.stringify(basket));
  } catch (error) {
    // The basket can still work for this visit if storage is blocked.
  }
  updateBasket();
}

function updateBasket() {
  let count = 0;
  let total = 0;
  const cartItems = document.querySelector("#cart-items");

  Object.keys(basket).forEach(function (id) {
    if (!products[id]) return;
    const quantity = Math.min(99, Math.max(0, Number(basket[id]) || 0));
    if (quantity === 0) {
      delete basket[id];
    } else {
      basket[id] = quantity;
      count += quantity;
      total += products[id].price * quantity;
    }
  });

  document.querySelectorAll(".cart-count").forEach(function (badge) {
    badge.textContent = count;
  });
  document.querySelectorAll("[data-open-cart]").forEach(function (button) {
    button.setAttribute("aria-label", "Open basket, " + count + " items");
  });

  if (!cartItems) return;
  const totalElement = document.querySelector("#cart-total");
  totalElement.textContent = pounds(total);

  if (count === 0) {
    cartItems.innerHTML = '<p class="cart-empty">Your basket is empty. Have a look at the shop to find some gear.</p>';
    return;
  }

  cartItems.innerHTML = Object.keys(basket).filter(function (id) {
    return products[id] && basket[id] > 0;
  }).map(function (id) {
    const item = products[id];
    return '<div class="cart-item">' +
      '<img src="images/products/' + item.photo + '" alt="">' +
      '<div><strong>' + item.name + '</strong>' +
      '<p>' + pounds(item.price) + ' each</p>' +
      '<div class="cart-item-controls">' +
      '<button type="button" data-quantity="-1" data-id="' + id + '" aria-label="Remove one ' + item.name + '">−</button>' +
      '<span>' + basket[id] + '</span>' +
      '<button type="button" data-quantity="1" data-id="' + id + '" aria-label="Add one ' + item.name + '">+</button>' +
      '<button type="button" class="remove-item" data-remove="' + id + '">Remove</button>' +
      '</div></div></div>';
  }).join("");
}

const cartDialog = document.querySelector("#cart-dialog");
document.querySelectorAll("[data-open-cart]").forEach(function (button) {
  button.addEventListener("click", function () {
    updateBasket();
    if (cartDialog && !cartDialog.open) cartDialog.showModal();
  });
});

document.querySelectorAll("[data-close-cart]").forEach(function (button) {
  button.addEventListener("click", function () {
    if (cartDialog) cartDialog.close();
  });
});

if (cartDialog) {
  cartDialog.addEventListener("click", function (event) {
    if (event.target === cartDialog) cartDialog.close();
    const quantityButton = event.target.closest("[data-quantity]");
    const removeButton = event.target.closest("[data-remove]");

    if (quantityButton) {
      const id = quantityButton.dataset.id;
      basket[id] = (Number(basket[id]) || 0) + Number(quantityButton.dataset.quantity);
      if (basket[id] <= 0) delete basket[id];
      saveBasket();
    }
    if (removeButton) {
      delete basket[removeButton.dataset.remove];
      saveBasket();
    }
  });
}

// Add to basket buttons
document.querySelectorAll(".add-to-cart").forEach(function (button) {
  button.addEventListener("click", function () {
    const id = button.dataset.add;
    if (!products[id]) return;
    basket[id] = (Number(basket[id]) || 0) + 1;
    saveBasket();
    button.textContent = "Added ✓";
    window.setTimeout(function () {
      button.textContent = "Add to basket ＋";
    }, 1200);
  });
});

updateBasket();

// Filter and sort products on the shop page
const filterForm = document.querySelector("#filter-form");
const productGrid = document.querySelector("#product-grid");

if (filterForm && productGrid) {
  const cards = Array.from(productGrid.querySelectorAll(".product-card"));
  const search = document.querySelector("#search");
  const bikeType = document.querySelector("#bike-type");
  const productType = document.querySelector("#product-type");
  const productSize = document.querySelector("#product-size");
  const priceRange = document.querySelector("#price-range");
  const brand = document.querySelector("#brand");
  const inStock = document.querySelector("#in-stock");
  const sort = document.querySelector("#sort");

  // Category cards on Home link here with ?bike=road etc.
  const params = new URLSearchParams(window.location.search);
  const requestedBike = params.get("bike");
  const requestedCategory = params.get("category");
  if (Array.from(productType.options).some(option => option.value === requestedCategory)) productType.value = requestedCategory;
  if (["road", "gravel", "mountain"].includes(requestedBike)) {
    bikeType.value = requestedBike;
  }

  function filterProducts() {
    document.querySelectorAll(".shop-categories a").forEach(link => {
      if (link.dataset.category === productType.value) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    const query = search.value.trim().toLowerCase();
    let count = 0;

    cards.forEach(function (card) {
      const price = Number(card.dataset.price);
      const matchesSearch = (card.dataset.name + " " + card.textContent).toLowerCase().includes(query);
      const matchesBike = !bikeType.value || card.dataset.bike.split(" ").includes(bikeType.value);
      const matchesType = !productType.value || card.dataset.type === productType.value;
      const matchesSize = !productSize.value || card.dataset.size.split(" ").includes(productSize.value);
      const matchesBrand = !brand.value || card.dataset.brand === brand.value;
      const matchesStock = !inStock.checked || card.dataset.stock === "true";
      const matchesPrice = !priceRange.value ||
        (priceRange.value === "under20" && price < 20) ||
        (priceRange.value === "20-50" && price >= 20 && price <= 50) ||
        (priceRange.value === "over50" && price > 50);

      const show = matchesSearch && matchesBike && matchesType &&
        matchesSize && matchesBrand && matchesStock && matchesPrice;
      card.hidden = !show;
      if (show) count++;
    });

    const sorted = cards.slice().sort(function (a, b) {
      if (sort.value === "price-up") return Number(a.dataset.price) - Number(b.dataset.price);
      if (sort.value === "price-down") return Number(b.dataset.price) - Number(a.dataset.price);
      return a.dataset.name.localeCompare(b.dataset.name);
    });
    sorted.forEach(function (card) { productGrid.appendChild(card); });

    document.querySelector("#product-count").textContent = count + (count === 1 ? " item" : " items");
    document.querySelector("#filter-feedback").textContent =
      count === cards.length ? "Showing all example products." : "Showing " + count + " matching products.";
    document.querySelector("#empty-results").hidden = count !== 0;
  }

  function clearFilters() {
    filterForm.reset();
    search.value = "";
    sort.value = "name";
    history.replaceState(null, "", window.location.pathname + window.location.hash);
    filterProducts();
  }

  filterForm.addEventListener("change", filterProducts);
  search.addEventListener("input", filterProducts);
  sort.addEventListener("change", filterProducts);
  document.querySelector("#clear-filters").addEventListener("click", clearFilters);
  document.querySelector("#empty-clear").addEventListener("click", clearFilters);

  const filterToggle = document.querySelector("#filter-toggle");
  const filterPanel = document.querySelector("#filters");
  filterToggle.addEventListener("click", function () {
    const open = filterPanel.classList.toggle("is-open");
    filterToggle.setAttribute("aria-expanded", String(open));
  });

  filterProducts();

  if (window.location.hash === "#basket") {
    cartDialog.showModal();
  }
}

// The contact form is a demonstration, so no data is sent or saved.
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    document.querySelector("#form-status").textContent =
      "Your example message is ready. Nothing was sent because this is a coursework prototype.";
    contactForm.reset();
  });
}

/* Extra interface interactions - written for VeloForge */
(function () {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.querySelector(".site-header");
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.append(progress);
  const topButton = document.createElement("button");
  topButton.type = "button";
  topButton.className = "back-top";
  topButton.textContent = "↑";
  topButton.setAttribute("aria-label", "Back to top");
  topButton.hidden = true;
  document.body.append(topButton);
  topButton.addEventListener("click", () => window.scrollTo({top: 0, behavior: reducedMotion.matches ? "instant" : "smooth"}));
  function scrollUpdate() {
    const distance = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = "scaleX(" + (distance > 0 ? scrollY / distance : 0) + ")";
    topButton.hidden = scrollY < 450;
    if (header) header.classList.toggle("scrolled", scrollY > 30);
  }
  window.addEventListener("scroll", scrollUpdate, {passive: true});
  window.addEventListener("resize", scrollUpdate);
  scrollUpdate();

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: .12});
    document.querySelectorAll(".section-header, .ride-card, .product-card, .values-grid article, .quote-grid blockquote, .contact-form, .info-panels article").forEach(el => observer.observe(el));
  }

  const toast = document.createElement("div");
  toast.className = "shop-toast";
  toast.setAttribute("role", "status");
  toast.hidden = true;
  document.body.append(toast);
  let toastTimer;
  document.addEventListener("click", event => {
    const add = event.target.closest("[data-add]");
    if (!add || !products[add.dataset.add]) return;
    toast.textContent = products[add.dataset.add].name + " added to your basket.";
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 3000);
  });

  const pictures = Array.from(document.querySelectorAll(".gallery-grid a"));
  if (pictures.length) {
    const viewer = document.createElement("dialog");
    viewer.className = "gallery-view";
    viewer.setAttribute("aria-label", "Product image gallery");
    viewer.innerHTML = '<div class="gallery-controls"><button type="button" data-prev>Previous</button><button type="button" data-gallery-close>Close</button><button type="button" data-next>Next</button></div><img alt=""><p aria-live="polite"></p>';
    document.body.append(viewer);
    let selected = 0;
    function showPicture(index) {
      selected = (index + pictures.length) % pictures.length;
      const link = pictures[selected];
      const thumb = link.querySelector("img");
      viewer.querySelector("img").src = link.href;
      viewer.querySelector("img").alt = thumb.alt;
      viewer.querySelector("p").textContent = (selected + 1) + " / " + pictures.length + " — " + thumb.alt;
    }
    pictures.forEach((link, index) => link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      showPicture(index);
      viewer.showModal();
    }));
    viewer.querySelector("[data-gallery-close]").addEventListener("click", () => viewer.close());
    viewer.querySelector("[data-prev]").addEventListener("click", () => showPicture(selected - 1));
    viewer.querySelector("[data-next]").addEventListener("click", () => showPicture(selected + 1));
    viewer.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft") showPicture(selected - 1);
      if (event.key === "ArrowRight") showPicture(selected + 1);
    });
    viewer.addEventListener("click", event => { if (event.target === viewer) viewer.close(); });
  }
})();

/* Optional desktop pointer and motion effects */
(function () {
  const motion = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  let ring, frame, x = 0, y = 0, rx = 0, ry = 0;
  function removeRing() {
    if (ring) ring.remove();
    ring = null;
    if (frame) cancelAnimationFrame(frame);
    frame = null;
  }
  function follow() {
    if (!ring) return;
    rx += (x - rx) * .2;
    ry += (y - ry) * .2;
    ring.style.left = rx + "px";
    ring.style.top = ry + "px";
    if (Math.abs(x - rx) + Math.abs(y - ry) > .15) frame = requestAnimationFrame(follow);
    else frame = null;
  }
  document.addEventListener("pointermove", event => {
    if (!motion.matches || event.pointerType !== "mouse") return;
    if (!ring) {
      ring = document.createElement("div");
      ring.className = "pointer-ring";
      ring.setAttribute("aria-hidden", "true");
      document.body.append(ring);
      rx = event.clientX; ry = event.clientY;
    }
    x = event.clientX; y = event.clientY;
    ring.classList.add("active");
    ring.classList.toggle("over-link", !!event.target.closest("a,button,summary"));
    ring.classList.toggle("over-input", !!event.target.closest("input,textarea,select,[contenteditable]"));
    if (!frame) frame = requestAnimationFrame(follow);
  }, {passive:true});
  document.addEventListener("pointerout", event => {
    if (!event.relatedTarget && ring) ring.classList.remove("active");
  });
  window.addEventListener("blur", () => { if (ring) ring.classList.remove("active"); });
  motion.addEventListener("change", () => { if (!motion.matches) removeRing(); });
  document.addEventListener("pointerdown", event => {
    if (!motion.matches || event.pointerType !== "mouse" || event.button !== 0) return;
    if (ring) ring.classList.add("pressed");
    const pulse = document.createElement("span");
    pulse.className = "pointer-pulse";
    pulse.setAttribute("aria-hidden", "true");
    pulse.style.left = event.clientX + "px";
    pulse.style.top = event.clientY + "px";
    document.body.append(pulse);
    setTimeout(() => pulse.remove(), 600);
    const button = event.target.closest(".button,.product-action");
    if (button) {
      const bounds = button.getBoundingClientRect();
      const wave = document.createElement("span");
      wave.className = "click-wave";
      wave.setAttribute("aria-hidden", "true");
      wave.style.left = event.clientX - bounds.left + "px";
      wave.style.top = event.clientY - bounds.top + "px";
      button.append(wave);
      setTimeout(() => wave.remove(), 600);
    }
  }, {passive:true});
  window.addEventListener("pointerup", () => { if (ring) ring.classList.remove("pressed"); });
  document.querySelectorAll(".banner-text,.product-card,.ride-card").forEach(card => {
    card.addEventListener("pointermove", event => {
      if (!motion.matches || event.pointerType !== "mouse") return;
      const box = card.getBoundingClientRect();
      const px = (event.clientX - box.left) / box.width;
      const py = (event.clientY - box.top) / box.height;
      card.style.setProperty("--mouse-x", (px * 100) + "%");
      card.style.setProperty("--mouse-y", (py * 100) + "%");
      if (!card.matches(".banner-text")) {
        const dx = px - .5, dy = py - .5;
        card.style.setProperty("--tilt-axis", (-dy) + " " + dx + " 0");
        card.style.setProperty("--tilt-angle", Math.min(5, Math.hypot(dx,dy)*8) + "deg");
        card.classList.add("tilt-on");
      }
    }, {passive:true});
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-angle","0deg");
    });
  });
  document.addEventListener("click", event => {
    if (event.target.closest("[data-add]")) {
      document.querySelectorAll(".cart-count").forEach(badge => {
        badge.classList.remove("bump");
        requestAnimationFrame(() => badge.classList.add("bump"));
      });
    }
  });
  const picture = document.querySelector(".gallery-view img");
  if (picture) picture.addEventListener("load", () => {
    picture.classList.remove("gallery-change");
    requestAnimationFrame(() => picture.classList.add("gallery-change"));
  });
})();

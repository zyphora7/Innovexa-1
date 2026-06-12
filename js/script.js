// =========================
// DARK MODE TOGGLE
// =========================
const darkBtn = document.getElementById("darkModeToggle") || document.getElementById("theme-toggle");

darkBtn?.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // save preference
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

// load theme
window.addEventListener("load", () => {
  const theme = localStorage.getItem("theme");
  if (theme === "dark") document.body.classList.add("dark");
  
  // Initialize particles
  createParticles();
  
  // Initialize observer
  initScrollObserver();
});

// =========================
// PARTICLES BACKGROUND                                                           
// =========================
// function createParticles() {
//   const container = document.createElement('div');
//   container.id = 'particles-container';
//   document.body.prepend(container);

//   const particleCount = 20;

//   for (let i = 0; i < particleCount; i++) {
//     const particle = document.createElement('div');
//     particle.classList.add('particle');
    
//     // Randomize properties
//     const size = Math.random() * 15 + 5 + 'px';
//     const left = Math.random() * 100 + 'vw';
//     const delay = Math.random() * 15 + 's';
//     const duration = Math.random() * 10 + 10 + 's';
    
//     particle.style.width = size;
//     particle.style.height = size;
//     particle.style.left = left;
//     particle.style.animationDelay = delay;
//     particle.style.animationDuration = duration;
    
//     container.appendChild(particle);
//   }
// }

// =========================
// SCROLL ANIMATIONS (Intersection Observer)
// =========================
function initScrollObserver() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  // Select all potential animated elements
  const animatableElements = document.querySelectorAll('section > div, section > h2, .card, .stat-box, .info-card, form, .review-box');
  
  animatableElements.forEach(el => {
    el.classList.add('animate-on-scroll');
    observer.observe(el);
  });
}


// =========================
// FORM VALIDATION
// =========================
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");

form?.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !subject || !message) {
    msg.textContent = "❌ Please fill all required fields!";
    msg.style.color = "#ff4d4d";
    return;
  }

  msg.textContent = "✅ Message sent successfully!";
  msg.style.color = "#00f5d4";

  form.reset();
});


// =========================
// SCROLL TO TOP BUTTON
// =========================
let topBtn = document.getElementById("topBtn");

if (!topBtn) {
  topBtn = document.createElement("button");
  topBtn.innerText = "↑";
  topBtn.id = "topBtn";
  document.body.appendChild(topBtn);
}

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    topBtn.classList.add("visible");
  } else {
    topBtn.classList.remove("visible");
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


// =========================
// SIMPLE SEARCH FILTER (for menu cards)
// =========================
function searchItems(query) {
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const text = card.innerText.toLowerCase();
    if (text.includes(query.toLowerCase())) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}

const searchInput = document.getElementById("search");
searchInput?.addEventListener("input", (e) => {
  searchItems(e.target.value);
});


// =========================
// ADD TO CART SYSTEM
// =========================
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartCountEl = document.getElementById("cart-count");

function updateCartCount() {
  if (cartCountEl) {
    cartCountEl.textContent = cart.length;
  }
}

function addToCart(item) {
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  
  // Create simple floating notification
  const notification = document.createElement('div');
  notification.innerText = `🛒 ${item} added to cart!`;
  notification.style.position = 'fixed';
  notification.style.bottom = '20px';
  notification.style.left = '50%';
  notification.style.transform = 'translateX(-50%)';
  notification.style.background = 'var(--accent-neon)';
  notification.style.color = '#fff';
  notification.style.padding = '10px 20px';
  notification.style.borderRadius = '20px';
  notification.style.boxShadow = '0 5px 15px var(--accent-neon-glow)';
  notification.style.zIndex = '9999';
  notification.style.transition = 'opacity 0.5s ease';
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.opacity = '0';
    setTimeout(() => notification.remove(), 500);
  }, 2000);
}

const addToCartBtns = document.querySelectorAll('.add-cart');
addToCartBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    // Get item name from the sibling h3
    const itemName = e.target.parentElement.querySelector('h3').innerText;
    addToCart(itemName);
  });
});

// Init cart count on load
updateCartCount();


// =========================
// ESTIMATE ORDER COST (Menu page)
// =========================
const quantitySelect = document.getElementById("quantity");
const priceDisplay = document.getElementById("price");

quantitySelect?.addEventListener("change", (e) => {
  if (priceDisplay) {
    priceDisplay.innerText = `₹${e.target.value}`;
  }
});


// =========================
// TESTIMONIAL SLIDER
// =========================
const reviewElement = document.getElementById("review");
const reviews = [
  "Best ice cream in town! The flavors are so unique. 🍨",
  "Absolutely love the ambiance and the taste. Highly recommend! ✨",
  "Their seasonal specials are to die for. Will be coming back! 😍",
  "Incredible service and the glass UI on this site is amazing! 🚀"
];

let reviewIndex = 0;
if (reviewElement) {
  setInterval(() => {
    reviewIndex = (reviewIndex + 1) % reviews.length;
    // Add simple fade effect
    reviewElement.style.opacity = '0';
    setTimeout(() => {
      reviewElement.innerText = reviews[reviewIndex];
      reviewElement.style.opacity = '1';
    }, 500);
  }, 4000);
}
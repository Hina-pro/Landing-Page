document.documentElement.classList.add("js-enhanced");

// Mobile navigation toggle
const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Toast feedback helper
const toastEl = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

// Creation Inquire & Save Idea Interactions
const cakeChoiceInput = document.getElementById("cake-choice");
const customerNameInput = document.getElementById("customer-name");
const orderSection = document.getElementById("order");

document.addEventListener("click", (event) => {
  const inquireBtn = event.target.closest("[data-inquire]");
  if (inquireBtn) {
    const creationName = inquireBtn.dataset.inquire;
    if (cakeChoiceInput) cakeChoiceInput.value = creationName;
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: "smooth" });
    }
    setTimeout(() => {
      if (customerNameInput) customerNameInput.focus({ preventScroll: true });
    }, 350);
    showToast(`Selected "${creationName}" for your order request`);
    return;
  }

  const actionBtn = event.target.closest("[data-action]");
  if (actionBtn && actionBtn.dataset.action === "Like") {
    const pressed = actionBtn.getAttribute("aria-pressed") === "true";
    actionBtn.setAttribute("aria-pressed", String(!pressed));
    showToast(pressed ? "Removed from saved ideas" : "Saved to your cake ideas");
  }
});

// Occasion Highlights Carousel
const slides = Array.from(document.querySelectorAll(".room-slide"));
const dots = Array.from(document.querySelectorAll(".carousel-dot"));
const nextBtn = document.getElementById("carousel-next");
let activeSlide = 0;

function updateCarousel(index) {
  if (!slides.length) return;
  activeSlide = (index + slides.length) % slides.length;
  const nextIndex = (activeSlide + 1) % slides.length;
  const afterIndex = (activeSlide + 2) % slides.length;

  slides.forEach((slide, i) => {
    slide.classList.remove("is-active", "is-next", "is-after");
    if (i === activeSlide) slide.classList.add("is-active");
    else if (i === nextIndex) slide.classList.add("is-next");
    else if (i === afterIndex) slide.classList.add("is-after");
  });

  dots.forEach((dot, i) => {
    const active = i === activeSlide;
    dot.classList.toggle("is-active", active);
    dot.setAttribute("aria-selected", String(active));
  });
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => updateCarousel(activeSlide + 1));
}

document.querySelectorAll("[data-next-slide]").forEach((btn) => {
  btn.addEventListener("click", () => updateCarousel(activeSlide + 1));
});

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const idx = Number(dot.dataset.slide);
    if (!Number.isNaN(idx)) updateCarousel(idx);
  });
});

// Order Inquiry Form validation
const orderForm = document.getElementById("order-form");
const orderStatus = document.getElementById("order-status");

if (orderForm && orderStatus) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!orderForm.checkValidity()) {
      orderStatus.textContent = "Please fill in your name, phone number, and desired bake.";
      const firstInvalid = orderForm.querySelector(":invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    const name = customerNameInput?.value.trim() || "Friend";
    orderStatus.textContent = `Thank you, ${name}! Your custom bake request has been noted.`;
    orderForm.reset();
    showToast("Order request received");
  });
}

// Newsletter form validation
const newsletterForm = document.getElementById("newsletter-form");
const newsletterInput = document.getElementById("newsletter-email");
const newsletterStatus = document.getElementById("newsletter-status");

if (newsletterForm && newsletterInput && newsletterStatus) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = newsletterInput.value.trim();
    if (!value || !newsletterInput.checkValidity()) {
      newsletterStatus.textContent = "Please enter a valid email address.";
      newsletterInput.focus();
      return;
    }
    newsletterStatus.textContent = "Subscribed! You'll hear about festive boxes & specials.";
    newsletterForm.reset();
  });
}

// Scroll Reveal Observer (guarantees elements at or above viewport are always visible)
const revealEls = Array.from(document.querySelectorAll(".reveal"));

function revealVisibleElements() {
  const triggerBottom = window.innerHeight + 80;
  revealEls.forEach((el) => {
    if (el.classList.contains("is-visible")) return;
    const rect = el.getBoundingClientRect();
    if (rect.top <= triggerBottom) {
      el.classList.add("is-visible");
    }
  });
}

if ("IntersectionObserver" in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
  window.addEventListener("scroll", revealVisibleElements, { passive: true });
  revealVisibleElements();
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

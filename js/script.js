// ===================================
// PORTFOLIO - Complete JavaScript
// ===================================

// Initialize all functionality when DOM is ready
function initializeApp() {
  // ===== 1. DARK MODE TOGGLE =====
  const darkModeBtn = document.getElementById("darkModeBtn");
  const sunIcon = document.getElementById("sunIcon");
  const moonIcon = document.getElementById("moonIcon");
  const html = document.documentElement;

  function updateDarkModeIcon(isDark) {
    if (sunIcon && moonIcon) {
      if (isDark) {
        sunIcon.classList.remove("hidden");
        moonIcon.classList.add("hidden");
      } else {
        sunIcon.classList.add("hidden");
        moonIcon.classList.remove("hidden");
      }
    }
  }

  // Initialize dark mode from localStorage
  const darkModeSetting = localStorage.getItem("darkMode");
  if (darkModeSetting === "enabled") {
    html.classList.add("dark");
    updateDarkModeIcon(true);
  } else if (darkModeSetting === "disabled") {
    html.classList.remove("dark");
    updateDarkModeIcon(false);
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    html.classList.add("dark");
    updateDarkModeIcon(true);
  } else {
    html.classList.remove("dark");
    updateDarkModeIcon(false);
  }

  // Dark mode button click
  if (darkModeBtn) {
    darkModeBtn.addEventListener("click", () => {
      html.classList.toggle("dark");
      const isDark = html.classList.contains("dark");
      localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");
      updateDarkModeIcon(isDark);
      console.log("Dark mode:", isDark);
    });
  }

  // ===== 2. MOBILE MENU TOGGLE =====
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const menuIcon = document.getElementById("menuIcon");
  const closeIcon = document.getElementById("closeIcon");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
      if (menuIcon) menuIcon.classList.toggle("hidden");
      if (closeIcon) closeIcon.classList.toggle("hidden");
    });
  }

  // Close mobile menu when clicking on a link
  if (mobileMenu) {
    const mobileMenuLinks = mobileMenu.querySelectorAll("a");
    mobileMenuLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        if (menuIcon) menuIcon.classList.remove("hidden");
        if (closeIcon) closeIcon.classList.add("hidden");
      });
    });
  }

  // ===== 3. SCROLL FADE ANIMATION (Intersection Observer) =====
  const scrollFadeElements = document.querySelectorAll(".scroll-fade");
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, observerOptions);

  scrollFadeElements.forEach((element) => {
    observer.observe(element);
  });

  // ===== 4. SMOOTH SCROLLING & ACTIVE NAV LINK ON SCROLL =====
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  function updateActiveNavLink() {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (scrollY >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavLink);

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href !== "#" && document.querySelector(href)) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        setTimeout(updateActiveNavLink, 100);
      }
    });
  });

  // ===== 5. TYPING ANIMATION (Hero Section) =====
  const typingElement = document.querySelector(".typing-animation");
  if (typingElement) {
    const originalText = "Frontend Developer & UI Designer";
    typingElement.textContent = "";
    let index = 0;

    function type() {
      if (index < originalText.length) {
        typingElement.textContent += originalText.charAt(index);
        index++;
        setTimeout(type, 100);
      } else {
        setTimeout(() => {
          typingElement.textContent = "";
          index = 0;
          type();
        }, 3000);
      }
    }
    type();
  }

  // ===== 6. CONTACT FORM VALIDATION =====
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name")?.value.trim() || "";
      const email = document.getElementById("email")?.value.trim() || "";
      const message = document.getElementById("message")?.value.trim() || "";

      clearAllErrors();
      let isValid = true;

      if (name.length < 2) {
        showError("name", "Name must be at least 2 characters");
        isValid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showError("email", "Please enter a valid email address");
        isValid = false;
      }

      if (message.length < 10) {
        showError("message", "Message must be at least 10 characters");
        isValid = false;
      }

      if (isValid) {
        console.log("Form submitted:", { name, email, message });
        alert("✓ Thank you for your message! I'll get back to you within 24 hours.");
        contactForm.reset();
      }
    });

    const inputs = contactForm.querySelectorAll("input, textarea");
    inputs.forEach((input) => {
      input.addEventListener("blur", () => validateField(input.id));
      input.addEventListener("focus", () => clearError(input.id));
    });
  }
}

// Helper Functions
function validateField(fieldId) {
  const field = document.getElementById(fieldId);
  if (!field) return;

  let isValid = true;
  let errorMessage = "";

  if (fieldId === "name" && field.value.trim().length < 2) {
    isValid = false;
    errorMessage = "Name must be at least 2 characters";
  } else if (fieldId === "email") {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(field.value.trim())) {
      isValid = false;
      errorMessage = "Please enter a valid email address";
    }
  } else if (fieldId === "message" && field.value.trim().length < 10) {
    isValid = false;
    errorMessage = "Message must be at least 10 characters";
  }

  if (!isValid) {
    showError(fieldId, errorMessage);
  } else {
    clearError(fieldId);
  }
}

function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  if (!field) return;

  const errorSpan = field.nextElementSibling;
  if (errorSpan && errorSpan.classList.contains("error-message")) {
    errorSpan.textContent = message;
    errorSpan.classList.remove("hidden");
  }
  field.classList.add("border-red-500");
}

function clearError(fieldId) {
  const field = document.getElementById(fieldId);
  if (!field) return;

  const errorSpan = field.nextElementSibling;
  if (errorSpan && errorSpan.classList.contains("error-message")) {
    errorSpan.textContent = "";
    errorSpan.classList.add("hidden");
  }
  field.classList.remove("border-red-500");
}

function clearAllErrors() {
  document.querySelectorAll(".error-message").forEach((span) => {
    span.textContent = "";
    span.classList.add("hidden");
  });
  document.querySelectorAll("input, textarea").forEach((field) => {
    field.classList.remove("border-red-500");
  });
}

// Initialize when DOM is loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}

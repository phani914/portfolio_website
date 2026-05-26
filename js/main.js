const navToggle = document.querySelector(".nav-toggle");
const mobileToggleBar = document.querySelector(".mobile-toggle-bar");
const navLinks = document.querySelector(".nav-links");
const menuLinks = document.querySelectorAll(".nav-links a");
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector(".form-status");
const loginForm = document.querySelector("#loginForm");
const registerForm = document.querySelector("#registerForm");
const loginStatus = document.querySelector(".login-status");
const registerStatus = document.querySelector(".register-status");
const themeToggle = document.querySelector(".theme-toggle");
const themeLabel = document.querySelector(".theme-label");
const galleryFilters = document.querySelectorAll(".gallery-filter");
const projectCards = document.querySelectorAll(".project-card");
const storedTheme = localStorage.getItem("portfolio-theme");
const revealElements = document.querySelectorAll(
  ".section-heading, .about-grid > p, .about-points > div, .skill-card, .gallery-controls, .project-card, .contact-panel, .footer-grid, .footer-bottom, .auth-intro, .auth-card, .skill-detail-panel, .skill-detail-card, .process-grid > div"
);

document.body.classList.add("motion-ready");

const applyTheme = (theme) => {
  const isDark = theme === "dark";

  document.documentElement.dataset.theme = theme;

  if (themeToggle && themeLabel) {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    themeLabel.textContent = isDark ? "Dark" : "Light";
  }
};

if (storedTheme === "dark" || storedTheme === "light") {
  applyTheme(storedTheme);
} else {
  applyTheme("light");
}

const setMenuState = (isOpen) => {
  if (navToggle) {
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.classList.toggle("is-open", isOpen);
  }

  if (mobileToggleBar) {
    mobileToggleBar.setAttribute("aria-expanded", String(isOpen));
    mobileToggleBar.classList.toggle("is-open", isOpen);
  }

  if (navLinks) {
    navLinks.classList.toggle("is-open", isOpen);
  }
};

const toggleMenu = () => {
  const isOpen = navLinks?.classList.contains("is-open");
  setMenuState(!isOpen);
};

if (navLinks) {
  navToggle?.addEventListener("click", toggleMenu);
  mobileToggleBar?.addEventListener("click", toggleMenu);

  menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setMenuState(false);
    });
  });
}

themeToggle?.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  localStorage.setItem("portfolio-theme", nextTheme);
  applyTheme(nextTheme);
});

galleryFilters.forEach((filterButton) => {
  filterButton.addEventListener("click", () => {
    const selectedFilter = filterButton.dataset.filter;

    galleryFilters.forEach((button) => {
      const isActive = button === filterButton;

      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach((card) => {
      const categories = card.dataset.category?.split(" ") || [];
      const shouldShow = selectedFilter === "all" || categories.includes(selectedFilter);

      card.hidden = !shouldShow;

      if (shouldShow) {
        card.classList.remove("is-visible");
        requestAnimationFrame(() => {
          card.classList.add("is-visible");
        });
      }
    });
  });
});

if (revealElements.length) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  revealElements.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 70}ms`);
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.12,
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  }
}

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    contactForm.classList.add("was-validated");

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "there").trim();

    contactForm.reset();
    contactForm.classList.remove("was-validated");
    formStatus.textContent = `Thanks, ${name}. Your project inquiry is ready to be connected to an email or backend service.`;
  });
}

if (loginForm && loginStatus) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    loginForm.reset();
    loginStatus.textContent = "Login details received. Connect this form to your backend to authenticate users.";
  });
}

if (registerForm && registerStatus) {
  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    registerForm.reset();
    registerStatus.textContent = "Registration details received. Connect this form to your backend to create accounts.";
  });
}

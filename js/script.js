document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("js-ready");

  const siteHeader = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const brandLink = document.querySelector(".nav-brand");
  const yearElement = document.getElementById("year");
  const toast = document.getElementById("toast");
  const sectionTriggers = document.querySelectorAll("[data-section-link]");

  let toastTimer;

  // 1. Dynamic copyright year in footer
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 2. Subtle header shadow on scroll
  const handleHeaderScroll = () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  window.addEventListener("scroll", handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // 3. Toast notification helper
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  };

  // 4. Mobile menu helpers
  const closeMobileMenu = () => {
    if (!menuToggle || !navMenu) return;
    navMenu.classList.remove("is-open");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  const toggleMobileMenu = () => {
    if (!menuToggle || !navMenu) return;
    const isOpen = navMenu.classList.toggle("is-open");
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  };

  if (menuToggle) {
    menuToggle.addEventListener("click", toggleMobileMenu);
  }

  // Close mobile menu on Escape or outside click
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });

  document.addEventListener("click", (event) => {
    if (!navMenu || !menuToggle) return;
    const clickedInsideNav =
      navMenu.contains(event.target) || menuToggle.contains(event.target);
    if (!clickedInsideNav && navMenu.classList.contains("is-open")) {
      closeMobileMenu();
    }
  });

  // Reset mobile menu state when resizing to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });

  // 5. Navigation active state & smooth scrolling
  const setActiveNav = (targetName) => {
    navLinks.forEach((link) => {
      const linkTarget = link.getAttribute("data-nav-target");
      link.classList.toggle("is-active", linkTarget === targetName);
    });
  };

  if (brandLink) {
    brandLink.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveNav("hero");
      closeMobileMenu();
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = link.getAttribute("data-nav-target");
      if (target === "hero") {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        setActiveNav("hero");
        closeMobileMenu();
      }
    });
  });

  // 6. Navigate to sections when available (e.g., #projects), otherwise show notice
  sectionTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const href = trigger.getAttribute("href");
      const sectionName = trigger.getAttribute("data-section-link");
      const targetName = trigger.getAttribute("data-nav-target");
      const targetElement = href && href.startsWith("#") ? document.querySelector(href) : null;

      event.preventDefault();
      closeMobileMenu();

      if (targetElement) {
        if (targetName) {
          setActiveNav(targetName);
        }
        targetElement.scrollIntoView({ behavior: "smooth" });
        return;
      }

      if (targetName) {
        setActiveNav(targetName);
      }
      showToast(`${sectionName} section is not built yet and will be added next.`);
    });
  });

  // 7. Scroll reveal animation for content blocks
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  // 8. Active navigation sync on scroll for existing sections
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const syncActiveNavOnScroll = () => {
    if (sections.length === 0) return;
    const scrollMarker = window.scrollY + 140;
    let currentId = sections[0].id;

    sections.forEach((section) => {
      if (section.offsetTop <= scrollMarker) {
        currentId = section.id;
      }
    });

    setActiveNav(currentId);
  };

  window.addEventListener("scroll", syncActiveNavOnScroll, { passive: true });
});

import { useEffect } from "react";
import { useLocation } from "react-router";

function ScrollReveal() {
  const location = useLocation();

  useEffect(() => {
    const selectors = [
      ".section-heading",
      ".about-content",
      ".experience-card",
      ".skill-card",
      ".project-card",
      ".contact-section",
      ".case-study-hero",
      ".case-study-section",
      ".design-solution-section",
      ".case-study-gallery",
      ".krealogi-artifact",
      ".krealogi-screen-card",
      ".bank-reference-grid figure",
      ".bank-screen-card",
    ];

    const elements = Array.from(document.querySelectorAll(selectors.join(",")));
    elements.forEach((element, index) => {
      if (element.closest(".hero-section")) return;
      element.classList.add("scroll-reveal");
      element.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 45}ms`);
    });

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      elements.forEach((element) => element.classList.add("is-revealed"));
      return undefined;
    }

    const revealElement = (element) => {
      element.classList.add("is-revealed");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );

    const revealVisibleElements = () => {
      elements.forEach((element) => {
        const bounds = element.getBoundingClientRect();
        if (
          !element.classList.contains("is-revealed") &&
          bounds.top < window.innerHeight &&
          bounds.bottom > 0
        ) {
          revealElement(element);
          observer.unobserve(element);
        }
      });
    };

    elements.forEach((element) => {
      if (!element.classList.contains("is-revealed")) {
        observer.observe(element);
      }
    });
    window.addEventListener("scroll", revealVisibleElements, { passive: true });
    window.addEventListener("resize", revealVisibleElements);
    revealVisibleElements();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealVisibleElements);
      window.removeEventListener("resize", revealVisibleElements);
    };
  }, [location.pathname]);

  return null;
}

export default ScrollReveal;

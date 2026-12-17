
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";

const cvHref = "/documents/Aji-Hady-Candra-CV.pdf";

const sectionIds = [
  "home",
  "about",
  "experience",
  "skills",
  "projects",
  "contact",
];

function getScrollBehavior() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light",
  );

  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();

  const isProjectRoute = location.pathname.startsWith("/projects/");
  const visuallyActive = isProjectRoute ? "projects" : activeSection;

  // Follow system theme when no manual preference exists.
  useEffect(() => {
    const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");

    const followSystemTheme = () => {
      if (localStorage.getItem("portfolio-theme") === null) {
        setTheme(colorScheme.matches ? "dark" : "light");
      }
    };

    colorScheme.addEventListener("change", followSystemTheme);

    return () => {
      colorScheme.removeEventListener("change", followSystemTheme);
    };
  }, []);

  // Apply theme to document.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  // Update header appearance when scrolling.
  useEffect(() => {
    const updateHeaderState = () => {
      setScrolled(window.scrollY > 12);
    };

    updateHeaderState();

    window.addEventListener("scroll", updateHeaderState, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", updateHeaderState);
    };
  }, []);

  // Track active homepage section.
  useEffect(() => {
    if (isProjectRoute) return undefined;

    const updateActiveSection = () => {
      const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      if (sections.length === 0) return;

      const headerHeight =
        headerRef.current?.getBoundingClientRect().height ?? 88;

      const threshold = headerHeight + 32;

      const atPageEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4;

      if (atPageEnd) {
        setActiveSection("contact");
        return;
      }

      let currentSection = "home";

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= threshold) {
          currentSection = section.id;
        }
      });

      setActiveSection((current) =>
        current === currentSection ? current : currentSection,
      );
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [isProjectRoute, location.pathname]);

  // Handle Escape key and outside click.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const closeOnOutsideClick = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [menuOpen]);

  // Handle direct section navigation from URL hash.
  useEffect(() => {
    if (isProjectRoute || !location.hash) return undefined;

    const sectionId = location.hash.slice(1);

    const frame = window.requestAnimationFrame(() => {
      const section = document.getElementById(sectionId);

      if (!section) return;

      const headerHeight =
        headerRef.current?.getBoundingClientRect().height ?? 88;

      const top =
        window.scrollY +
        section.getBoundingClientRect().top -
        headerHeight -
        16;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: getScrollBehavior(),
      });
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [isProjectRoute, location.hash, location.pathname]);

  // Close mobile navigation.
  const closeMenu = () => {
    setMenuOpen(false);

    if (menuOpen) {
      window.requestAnimationFrame(() => {
        menuButtonRef.current?.focus();
      });
    }
  };

  // Navigate to homepage section.
  const selectSection = (sectionId) => {
    setActiveSection(sectionId);
    closeMenu();

    if (!isProjectRoute) {
      const section = document.getElementById(sectionId);

      if (section) {
        const headerHeight =
          headerRef.current?.getBoundingClientRect().height ?? 88;

        const top =
          window.scrollY +
          section.getBoundingClientRect().top -
          headerHeight -
          16;

        window.history.replaceState(null, "", `#${sectionId}`);

        window.scrollTo({
          top: Math.max(0, top),
          behavior: getScrollBehavior(),
        });
      }
    }
  };

  // Navigate from project pages to homepage sections.
  const handleSectionNavigation = (event, sectionId) => {
    event.preventDefault();

    if (isProjectRoute) {
      closeMenu();
      navigate(`/#${sectionId}`);
    } else {
      selectSection(sectionId);
    }
  };

  // Toggle dark/light theme.
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";

    localStorage.setItem("portfolio-theme", nextTheme);
    setTheme(nextTheme);
  };

  return (
    <header
      className={`site-header${scrolled ? " site-header--scrolled" : ""}`}
      ref={headerRef}
    >
      <a
        href="/#home"
        className="brand"
        onClick={(event) => {
          event.preventDefault();

          if (isProjectRoute) {
            navigate("/#home");
          } else {
            selectSection("home");
          }
        }}
      >
        AJI H.C.
      </a>

      {/* Mobile menu button */}
      <button
        ref={menuButtonRef}
        className="menu-toggle"
        type="button"
        aria-label={
          menuOpen ? "Close navigation menu" : "Open navigation menu"
        }
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          {menuOpen ? (
            <path d="m6 6 12 12M18 6 6 18" />
          ) : (
            <path d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Primary navigation */}
      <nav
        className={`navigation${menuOpen ? " navigation--open" : ""}`}
        id="primary-navigation"
        aria-label="Primary navigation"
      >
        {sectionIds.map((sectionId) => (
          <a
            key={sectionId}
            href={`/#${sectionId}`}
            onClick={(event) =>
              handleSectionNavigation(event, sectionId)
            }
            aria-current={
              visuallyActive === sectionId ? "location" : undefined
            }
          >
            {sectionId[0].toUpperCase() + sectionId.slice(1)}
          </a>
        ))}

        {/* Download CV */}
        <a
          className="nav-cv-link"
          href={cvHref}
          download="Aji-Hady-Candra-CV.pdf"
          onClick={closeMenu}
          aria-label="Download CV in PDF format"
        >
          Download CV
        </a>
      </nav>

      {/* Theme toggle */}
      <button
        className="theme-toggle"
        type="button"
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        aria-pressed={theme === "dark"}
        onClick={toggleTheme}
      >
        {theme === "dark" ? (
          <svg
            aria-hidden="true"
            focusable="false"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            focusable="false"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
          </svg>
        )}
      </button>
    </header>
  );
}

export default Navbar;

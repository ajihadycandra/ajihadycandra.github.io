import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";

const cvHref = "/documents/Aji-Hady-Candra-CV.pdf";
const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
  { id: "contact", label: "Contact" },
];
const spySections = ["home", "about", "skills", "projects", "contact"];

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

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    const updateHeaderState = () => setScrolled(window.scrollY > 12);
    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    return () => window.removeEventListener("scroll", updateHeaderState);
  }, []);

  useEffect(() => {
    if (isProjectRoute) return undefined;
    const updateActiveSection = () => {
      const sections = spySections
        .map((id) => document.getElementById(id))
        .filter(Boolean);
      if (!sections.length) return;
      const threshold =
        (headerRef.current?.getBoundingClientRect().height ?? 88) + 32;
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4
      ) {
        setActiveSection("contact");
        return;
      }
      let current = "home";
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= threshold) {
          current = section.id;
        }
      });
      setActiveSection((previous) =>
        previous === current ? previous : current,
      );
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [isProjectRoute, location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const closeOnOutsideClick = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (isProjectRoute || !location.hash) return undefined;
    const frame = window.requestAnimationFrame(() => {
      const section = document.getElementById(location.hash.slice(1));
      if (!section) return;
      const headerHeight =
        headerRef.current?.getBoundingClientRect().height ?? 88;
      window.scrollTo({
        top: Math.max(
          0,
          window.scrollY +
            section.getBoundingClientRect().top -
            headerHeight -
            16,
        ),
        behavior: getScrollBehavior(),
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isProjectRoute, location.hash, location.pathname]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const selectSection = (sectionId) => {
    setActiveSection(sectionId);
    closeMenu();
    if (isProjectRoute) return;
    const section = document.getElementById(sectionId);
    if (!section) return;
    const headerHeight =
      headerRef.current?.getBoundingClientRect().height ?? 88;
    window.history.replaceState(null, "", `#${sectionId}`);
    window.scrollTo({
      top: Math.max(
        0,
        window.scrollY +
          section.getBoundingClientRect().top -
          headerHeight -
          16,
      ),
      behavior: getScrollBehavior(),
    });
  };

  const handleSectionNavigation = (event, sectionId) => {
    event.preventDefault();
    if (isProjectRoute) {
      closeMenu();
      navigate(`/#${sectionId}`);
    } else {
      selectSection(sectionId);
    }
  };

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", nextTheme);
    setTheme(nextTheme);
  };

  return (
    <header
      ref={headerRef}
      className="site-header fixed inset-x-0 top-3 z-50 mx-auto block w-[min(calc(100%-24px),860px)] [transform:none] border-0 bg-transparent shadow-none backdrop-blur-none md:top-4 md:w-[min(calc(100%-48px),860px)]"
    >
      <div
        className={`relative grid w-full grid-cols-[1fr_auto] items-center gap-2 rounded-full border border-[var(--color-header-border)] px-4 py-1.5 shadow-[0_10px_30px_rgba(15,23,42,0.1)] backdrop-blur-md transition-colors md:grid-cols-[1fr_auto_1fr] md:gap-3 md:px-5 md:py-1.5 ${
          scrolled
            ? "bg-[var(--color-header-scrolled-surface)]"
            : "bg-[var(--color-header-surface)]"
        }`}
      >
        {/* LEFT: Brand -> Hero */}
        <a
          href="/#home"
          onClick={(event) => handleSectionNavigation(event, "home")}
          aria-current={visuallyActive === "home" ? "location" : undefined}
          className="justify-self-start font-display text-[15px] font-bold tracking-[-0.03em] whitespace-nowrap text-brand-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand md:text-base"
        >
          aji h.c.
        </a>

        {/* CENTER: Section links (Desktop & Tablet) */}
        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className="hidden items-center justify-self-center gap-1 md:flex"
        >
          {navItems.map((item) => {
            const isActive = visuallyActive === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(event) => handleSectionNavigation(event, item.id)}
                aria-current={isActive ? "location" : undefined}
                className={`inline-flex min-h-10 items-center rounded-full px-3.5 py-2 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                  isActive
                    ? "bg-tint font-bold text-brand"
                    : "font-medium text-muted-ink hover:text-brand"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* RIGHT: Download CV + Theme Toggle (+ Mobile Menu Trigger) */}
        <div className="flex items-center justify-self-end gap-1.5 md:gap-2">
          <a
            href={cvHref}
            download="Aji-Hady-Candra-CV.pdf"
            className="hidden min-h-10 items-center justify-center rounded-full border border-line px-3.5 py-2 text-xs font-bold whitespace-nowrap text-brand-ink transition-colors hover:border-brand-border hover:bg-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:inline-flex"
          >
            Download CV
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-brand-ink transition-colors hover:bg-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:hidden"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {menuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          <button
            type="button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "dark"}
            onClick={toggleTheme}
            className="theme-toggle inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-transparent text-brand-ink transition-colors hover:border-brand-border hover:bg-tint hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {theme === "dark" ? (
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="absolute top-[calc(100%+8px)] right-0 left-0 grid grid-cols-2 gap-1.5 rounded-2xl border border-line bg-panel p-3 shadow-[0_14px_32px_rgba(15,23,42,0.14)] md:hidden"
          >
            {navItems.map((item) => {
              const isActive = visuallyActive === item.id;
              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(event) => handleSectionNavigation(event, item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex min-h-11 items-center justify-center rounded-xl px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    isActive
                      ? "bg-tint font-bold text-brand"
                      : "font-medium text-muted-ink hover:bg-surface-muted hover:text-brand"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <a
              href={cvHref}
              download="Aji-Hady-Candra-CV.pdf"
              onClick={closeMenu}
              className="col-span-2 mt-1 flex min-h-11 items-center justify-center rounded-xl border border-line bg-canvas px-4 py-2 text-sm font-bold text-brand-ink transition-colors hover:border-brand-border hover:bg-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Download CV
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

export default Navbar;

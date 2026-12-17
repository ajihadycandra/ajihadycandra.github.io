import { useEffect, useState } from "react";

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getScrollBehavior() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

function CaseStudyNavigation({ slug }) {
  const [items, setItems] = useState([]);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const main = document.querySelector(".project-detail-layout__main");
    if (!main) {
      const frame = window.requestAnimationFrame(() => setItems([]));
      return () => window.cancelAnimationFrame(frame);
    }

    const headings = Array.from(
      main.querySelectorAll(
        ".case-study-section h2, .design-solution-section h2, .case-study-gallery h2",
      ),
    );
    const preparedItems = headings
      .filter((heading) => heading.textContent?.trim())
      .map((heading) => {
        const section = heading.closest("section");
        const id = heading.id || `${slug}-${slugify(heading.textContent)}`;
        heading.id = id;
        section?.classList.add("case-study-scroll-section");
        return { id, label: heading.textContent.trim() };
      });

    const frame = window.requestAnimationFrame(() => {
      setItems(preparedItems);
      setActiveId(preparedItems[0]?.id || "");
    });

    if (preparedItems.length === 0) return undefined;

    const updateActive = () => {
      const headerHeight =
        document.querySelector(".site-header")?.getBoundingClientRect().height ?? 88;
      const horizontalNavHeight = window.matchMedia("(max-width: 1024px)").matches
        ? document.querySelector(".case-study-navigation")?.getBoundingClientRect().height ?? 0
        : 0;
      const activeOffset = horizontalNavHeight
        ? headerHeight + horizontalNavHeight + 32
        : headerHeight + 140;
      let current = preparedItems[0].id;
      preparedItems.forEach((item) => {
        const element = document.getElementById(item.id);
        if (element && element.getBoundingClientRect().top <= activeOffset) {
          current = item.id;
        }
      });
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [slug]);

  if (items.length === 0) return null;

  const navigate = (event, id) => {
    event.preventDefault();
    const element = document.getElementById(id);
    if (!element) return;

    const headerHeight =
      document.querySelector(".site-header")?.getBoundingClientRect().height ?? 88;
    const horizontalNavHeight = window.matchMedia("(max-width: 1024px)").matches
      ? document.querySelector(".case-study-navigation")?.getBoundingClientRect().height ?? 0
      : 0;
    const top =
      window.scrollY +
      element.getBoundingClientRect().top -
      headerHeight -
      horizontalNavHeight -
      20;

    window.scrollTo({ top: Math.max(0, top), behavior: getScrollBehavior() });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav className="case-study-navigation" aria-label="Case study sections">
      <div className="case-study-navigation__inner">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={activeId === item.id ? "location" : undefined}
            onClick={(event) => navigate(event, item.id)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export default CaseStudyNavigation;

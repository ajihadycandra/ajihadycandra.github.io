import { useEffect, useRef, useState } from "react";

function Lightbox({ slug }) {
  const [images, setImages] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const closeButtonRef = useRef(null);
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    const detail = document.querySelector(".project-detail");
    if (!detail) return undefined;

    const candidates = Array.from(
      detail.querySelectorAll(
        ".gallery-grid img, .krealogi-artifact img, .krealogi-screen-media img, .bank-reference-grid img, .bank-screen-media img, .screen-media img",
      ),
    );

    const gallery = candidates.filter((image) =>
      image.closest(
        ".gallery-grid, .krealogi-artifact, .krealogi-screen-media, .bank-reference-grid, .bank-screen-media, .screen-media",
      ),
    );

    const frame = window.requestAnimationFrame(() => {
      setImages(
        gallery.map((image) => ({
          src: image.currentSrc || image.src,
          alt: image.alt || "Case study image",
        })),
      );
    });

    const open = (event) => {
      const image = event.currentTarget;
      const index = gallery.indexOf(image);
      if (index < 0) return;
      lastTriggerRef.current = image;
      setActiveIndex(index);
    };

    const keyDownHandlers = new WeakMap();
    gallery.forEach((image) => {
      image.setAttribute("role", "button");
      image.setAttribute("tabindex", "0");
      image.setAttribute("aria-label", `Open larger view: ${image.alt || "case study image"}`);
      image.classList.add("lightbox-trigger");
      image.addEventListener("click", open);
      const handleImageKeyDown = (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open({ currentTarget: image });
        }
      };
      keyDownHandlers.set(image, handleImageKeyDown);
      image.addEventListener("keydown", handleImageKeyDown);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      gallery.forEach((image) => {
        image.removeAttribute("role");
        image.removeAttribute("tabindex");
        image.removeAttribute("aria-label");
        image.classList.remove("lightbox-trigger");
        image.removeEventListener("click", open);
        const handleImageKeyDown = keyDownHandlers.get(image);
        if (handleImageKeyDown) {
          image.removeEventListener("keydown", handleImageKeyDown);
        }
      });
    };
  }, [slug]);

  useEffect(() => {
    if (activeIndex < 0) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveIndex(-1);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current <= 0 ? images.length - 1 : current - 1,
        );
      } else if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current >= images.length - 1 ? 0 : current + 1,
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
    };
  }, [activeIndex, images.length]);

  if (activeIndex < 0 || !images[activeIndex]) return null;

  const close = () => setActiveIndex(-1);
  const showPrevious = () =>
    setActiveIndex((current) => (current <= 0 ? images.length - 1 : current - 1));
  const showNext = () =>
    setActiveIndex((current) => (current >= images.length - 1 ? 0 : current + 1));

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Case study image viewer"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <button
        ref={closeButtonRef}
        className="lightbox-button lightbox-close"
        type="button"
        aria-label="Close image viewer"
        onClick={close}
      >
        ×
      </button>
      {images.length > 1 && (
        <>
          <button
            className="lightbox-button lightbox-prev"
            type="button"
            aria-label="Previous image"
            onClick={showPrevious}
          >
            ←
          </button>
          <button
            className="lightbox-button lightbox-next"
            type="button"
            aria-label="Next image"
            onClick={showNext}
          >
            →
          </button>
        </>
      )}
      <figure className="lightbox-content">
        <img src={images[activeIndex].src} alt={images[activeIndex].alt} />
        <figcaption>
          {activeIndex + 1} / {images.length}
        </figcaption>
      </figure>
    </div>
  );
}

export default Lightbox;

document.addEventListener("DOMContentLoaded", () => {
  const lightbox = document.getElementById("case-lightbox");
  const lightboxImage = document.getElementById("case-lightbox-image");
  const lightboxCaption = document.getElementById("case-lightbox-caption");
  const closeButton = lightbox?.querySelector(".case-lightbox-close");

  if (!lightbox || !lightboxImage || !lightboxCaption || !closeButton) return;

  document.querySelectorAll(".case-image-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (typeof lightbox.showModal !== "function") return;

      const thumbnail = link.querySelector("img");
      if (!thumbnail) return;

      event.preventDefault();
      lightboxImage.src = link.href;
      lightboxImage.alt = thumbnail.alt;
      lightboxCaption.textContent =
        link.closest("figure")?.querySelector("figcaption")?.textContent || thumbnail.alt;
      lightbox.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", () => lightbox.close());

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener("close", () => {
    lightboxImage.removeAttribute("src");
    lightboxImage.alt = "";
    lightboxCaption.textContent = "";
  });
});

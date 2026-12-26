function ArrowUpRightIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

function Contact() {
  return (
    <section className="py-14 sm:py-18 lg:py-22" id="contact">
      <div className="rounded-2xl border border-contrast-line bg-contrast p-7 text-contrast-ink sm:p-10 lg:rounded-[24px] lg:p-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="mb-4 flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.16em] text-brand uppercase">
              <span className="h-px w-6 bg-brand" aria-hidden="true" />
              Get in Touch
            </p>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.35rem)] leading-[1.05] font-bold tracking-[-0.04em] text-contrast-ink">
              Let’s work together.
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.7] text-contrast-muted sm:text-base">
              Open to discussing opportunities and collaborations in
              administrative operations, information systems, and UI/UX design.
            </p>
          </div>

          <div className="flex md:col-span-5 md:justify-end">
            <a
              href="mailto:ajihadycandra@gmail.com"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:w-auto"
            >
              <span>ajihadycandra@gmail.com</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

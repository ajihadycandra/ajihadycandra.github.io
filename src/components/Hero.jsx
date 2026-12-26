function Hero() {
  return (
    <section
      className="border-b border-line pb-12 pt-22 sm:pb-16 sm:pt-28 lg:pb-20 lg:pt-30"
      id="home"
    >
      <div className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-12 lg:grid-rows-[minmax(0,1.2fr)_auto]">
        {/* Dominant Introduction Tile */}
        <article className="flex flex-col justify-between gap-8 rounded-2xl border border-line bg-panel p-6 sm:p-8 md:col-span-12 lg:col-span-7 lg:row-span-2 lg:rounded-[20px] lg:p-9">
          <div>
            <div className="mb-6 flex items-center justify-between gap-4 sm:mb-8">
              <p className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.16em] text-muted-ink uppercase">
                <span className="h-px w-6 bg-brand" aria-hidden="true" />
                Portfolio · Cilacap, ID
              </p>

              <a
                className="inline-flex items-center gap-1 text-xs font-semibold text-muted-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                href="https://www.linkedin.com/in/ajihadycandra/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
              >
                LinkedIn
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.3vw,3.55rem)] leading-[1.04] font-bold tracking-[-0.04em] text-brand-ink">
              Aji Hady Candra<span className="text-brand">.</span>
            </h1>

            <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] leading-relaxed font-semibold tracking-[-0.015em] text-brand-ink sm:text-base lg:text-[17px]">
              <span>Administrative Operations</span>
              <span className="text-brand" aria-hidden="true">
                ·
              </span>
              <span>Information Systems</span>
              <span className="text-brand" aria-hidden="true">
                ·
              </span>
              <span>UI/UX Design</span>
            </p>

            <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.7] text-muted-ink sm:text-base sm:leading-[1.75]">
              Informatics Engineering graduate experienced in management
              information systems, operational administration, and UI/UX
              design—focused on structured workflows and clear digital
              interfaces.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              href="#projects"
            >
              View Work
              <span aria-hidden="true">→</span>
            </a>

            <a
              className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-xl border border-line bg-canvas px-5 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-border hover:bg-tint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              href="#contact"
            >
              Contact Me
            </a>
          </div>
        </article>

        {/* Medium Supporting Tile: Focus & Approach */}
        <article className="flex flex-col justify-between gap-6 rounded-2xl border border-contrast-line bg-contrast p-6 text-contrast-ink sm:p-7 md:col-span-7 lg:col-span-5 lg:rounded-[20px]">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-contrast-muted uppercase">
              01 / Focus
            </p>
            <span
              className="h-2 w-2 rounded-full bg-brand"
              aria-hidden="true"
            />
          </div>

          <div>
            <h2 className="font-display text-xl leading-[1.25] font-bold tracking-[-0.03em] text-contrast-ink sm:text-[22px]">
              Where structured operations meet clear interface design.
            </h2>
            <p className="mt-2.5 max-w-[40ch] text-sm leading-[1.65] text-contrast-muted">
              Combining systematic data accuracy, cross-team coordination, and
              iterative UI prototyping.
            </p>
          </div>
        </article>

        {/* Small Supporting Tile: Education & Ongoing Learning */}
        <article className="flex flex-col justify-between gap-5 rounded-2xl border border-brand-border bg-tint p-6 sm:p-7 md:col-span-5 lg:col-span-5 lg:rounded-[20px]">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-brand uppercase">
            02 / Education
          </p>

          <div>
            <h2 className="font-display text-lg leading-snug font-bold tracking-[-0.025em] text-brand-ink">
              B.Sc. in Informatics Engineering
            </h2>
            <p className="mt-1 text-sm text-muted-ink">
              Universitas Pasundan · 2015
            </p>
          </div>

          <p className="border-t border-brand-border/70 pt-3.5 text-xs leading-relaxed font-medium text-brand-ink/85">
            Ongoing focus: modern frontend architecture &amp; accessible design
            systems.
          </p>
        </article>
      </div>
    </section>
  );
}

export default Hero;

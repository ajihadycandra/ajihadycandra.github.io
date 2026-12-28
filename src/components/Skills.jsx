const skillCategories = [
  {
    id: "admin-ops",
    title: "Administrative & Operations",
    status: "Established",
    description:
      "Core operational competencies applied across program administration, inventory control, and documentation.",
    items: [
      "Data Processing",
      "MIS Administration",
      "Operational Administration",
      "Inventory Management",
      "Reporting and Documentation",
    ],
    layoutClass: "md:col-span-7 lg:col-span-7",
    surfaceClass: "border-line bg-panel",
    badgeClass: "border-line bg-surface-muted text-brand-ink",
    tagClass: "border-line bg-canvas text-brand-ink",
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    status: "Established",
    description:
      "End-to-end interface design workflow from discovery and flows through interactive prototypes.",
    items: [
      "User Research",
      "User Flow",
      "Wireframing",
      "Prototyping",
      "Usability Testing",
      "Figma",
    ],
    layoutClass: "md:col-span-5 lg:col-span-5",
    surfaceClass: "border-brand-border bg-tint",
    badgeClass: "border-brand-border bg-panel text-brand",
    tagClass: "border-brand-border/80 bg-panel text-brand-ink",
  },
  {
    id: "dev-learning",
    title: "Developer & Technical Learning",
    status: "Currently Learning",
    description:
      "Building practical frontend skills to bridge UI design decisions with modern web implementation.",
    items: ["HTML", "CSS", "JavaScript", "React", "Vite", "Tailwind CSS"],
    layoutClass: "md:col-span-6 lg:col-span-5",
    surfaceClass: "border-dashed border-line bg-surface-muted",
    badgeClass: "border-brand-border bg-tint text-brand",
    tagClass: "border-line bg-panel text-ink",
  },
  {
    id: "qa-learning",
    title: "QA & Automation Learning",
    status: "Currently Learning",
    description:
      "Developing hands-on familiarity with automated verification and multi-viewport quality checks.",
    items: [
      "Playwright",
      "Responsive Testing",
      "Functional Testing",
      "Cross-browser Testing",
    ],
    layoutClass: "md:col-span-6 lg:col-span-4",
    surfaceClass: "border-dashed border-line bg-surface-muted",
    badgeClass: "border-brand-border bg-tint text-brand",
    tagClass: "border-line bg-panel text-ink",
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    status: "Daily Tooling",
    description:
      "Everyday software for code, version control, and structured spreadsheets.",
    items: ["Git", "GitHub", "VS Code", "Microsoft Excel"],
    layoutClass: "md:col-span-12 lg:col-span-3",
    surfaceClass: "border-contrast-line bg-contrast text-contrast-ink",
    badgeClass: "border-contrast-line bg-contrast-overlay text-contrast-muted",
    tagClass: "border-contrast-line bg-contrast-overlay text-contrast-ink",
    isContrast: true,
  },
];

function Skills() {
  return (
    <section
      className="border-b border-line py-14 sm:py-18 lg:py-22"
      id="skills"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 md:flex-row md:items-end">
        <div>
          <p className="mb-3 flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.16em] text-brand uppercase">
            <span className="h-px w-6 bg-brand" aria-hidden="true" />
            Capabilities
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.12] font-bold tracking-[-0.035em] text-brand-ink">
            Skills &amp; Learning Focus
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-ink">
          <span className="inline-flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-brand-ink"
              aria-hidden="true"
            />
            Established experience
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full border border-brand bg-tint"
              aria-hidden="true"
            />
            Currently learning
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-12">
        {skillCategories.map((category) => (
          <article
            key={category.id}
            className={`flex flex-col justify-between gap-6 rounded-2xl border p-6 sm:p-7 lg:rounded-[20px] ${category.layoutClass} ${category.surfaceClass}`}
          >
            <div>
              <div className="mb-4 flex items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-[0.04em] ${category.badgeClass}`}
                >
                  {category.status}
                </span>
              </div>

              <h3
                className={`font-display text-lg leading-snug font-bold tracking-[-0.025em] sm:text-xl ${
                  category.isContrast ? "text-contrast-ink" : "text-brand-ink"
                }`}
              >
                {category.title}
              </h3>

              <p
                className={`mt-2 text-sm leading-relaxed ${
                  category.isContrast
                    ? "text-contrast-muted"
                    : "text-muted-ink"
                }`}
              >
                {category.description}
              </p>
            </div>

            <ul className="flex flex-wrap gap-2">
              {category.items.map((skill) => (
                <li
                  key={skill}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${category.tagClass}`}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;

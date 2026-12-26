import { Link } from "react-router";

function ProjectCard({ slug, title, subtitle, year, image, alt }) {
  return (
    <Link
      to={`/projects/${slug}`}
      aria-label={`View ${title} case study`}
      className="project-card-link group col-auto block min-w-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand lg:rounded-[20px]"
    >
      <article className="flex h-full flex-col rounded-2xl border border-line bg-panel p-3 transition-all duration-200 group-hover:border-brand-border group-hover:shadow-[0_12px_28px_-14px_rgba(23,37,84,0.14)] sm:p-3.5 lg:rounded-[20px]">
        <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-media lg:rounded-[14px]">
          <img
            src={image}
            alt={alt || title}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="px-1.5 pt-3.5 pb-1.5 sm:px-2 sm:pt-4">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-lg leading-snug font-bold tracking-[-0.025em] text-brand-ink transition-colors duration-200 group-hover:text-brand sm:text-[19px]">
              {title}
              <span
                aria-hidden="true"
                className="ml-1.5 inline-block text-sm font-semibold text-muted-ink/70 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
              >
                ↗
              </span>
            </h3>

            {year && (
              <span className="shrink-0 text-xs font-medium tabular-nums text-muted-ink">
                {year}
              </span>
            )}
          </div>

          <p className="mt-1 text-sm leading-relaxed text-muted-ink">
            {subtitle}
          </p>
        </div>
      </article>
    </Link>
  );
}

export default ProjectCard;

import ProjectCard from "./ProjectCard";
import projects from "../data/projects";

const projectCardMeta = {
  nextcluster: {
    subtitle: "Infrastructure Platform · UI/UX Design",
    year: "2023",
  },
  nextapi: {
    subtitle: "API Management · UI/UX Design",
    year: "2023",
  },
  "bank-jago": {
    title: "Bank Jago — Last Wish",
    subtitle: "Digital Insurance Concept · UI/UX Concept",
  },
  krealogi: {
    subtitle: "Simple CRM · UI/UX Design",
  },
};

function Projects() {
  return (
    <section
      className="border-b border-line py-14 sm:py-18 lg:py-22"
      id="projects"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 md:flex-row md:items-end">
        <div>
          <p className="mb-3 flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.16em] text-brand uppercase">
            <span className="h-px w-6 bg-brand" aria-hidden="true" />
            Work
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.12] font-bold tracking-[-0.035em] text-brand-ink">
            Selected Work
          </h2>
        </div>

        <p className="max-w-[38ch] text-sm leading-relaxed text-muted-ink">
          UI/UX case studies covering infrastructure tools, API platforms, and
          digital product concepts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:gap-6">
        {projects.map((project) => {
          const meta = projectCardMeta[project.slug] || {};
          return (
            <ProjectCard
              key={project.id}
              slug={project.slug}
              title={meta.title || project.title}
              subtitle={
                meta.subtitle ||
                `${project.description.replace(/\.$/, "")} · ${project.category}`
              }
              year={meta.year}
              image={project.image}
              alt={project.alt}
            />
          );
        })}
      </div>
    </section>
  );
}

export default Projects;

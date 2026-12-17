
import ProjectCard from "./ProjectCard";
import projects from "../data/projects";

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-heading">
        <p className="section-eyebrow">SELECTED WORK</p>
        <h2>Featured Projects</h2>
        <p>Some projects from my design portfolio.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            category={project.category}
            image={project.image}
            alt={project.alt}
            slug={project.slug}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;

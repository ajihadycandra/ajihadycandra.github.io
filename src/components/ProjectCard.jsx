
import { Link } from "react-router";

function ProjectCard({ slug, title, description, category, image, alt }) {
  return (
    <Link
      to={`/projects/${slug}`}
      className="project-card-link"
      aria-label={`View project: ${title}`}
    >
      <article className="project-card">
        <div className="project-image">
          <img src={image} alt={alt || title} />
          <span>{category}</span>
        </div>

        <div className="project-content">
          <h3>{title}</h3>
          <p>{description}</p>

          <span className="project-link">
            View Project ↗
          </span>
        </div>
      </article>
    </Link>
  );
}

export default ProjectCard;

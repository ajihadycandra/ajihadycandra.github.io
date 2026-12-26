
import { useEffect } from "react";
import { useParams, Link } from "react-router";
import projects from "../data/projects";
import { nextclusterDesignSolution } from "../data/nextclusterGallery";
import { nextapiDesignSolution } from "../data/nextapiGallery";
import {
  bankjagoShowcase,
  bankjagoStyleguide,
} from "../data/bankjagoGallery";
import {
  krealogiProcessArtifacts,
  krealogiPrototypeArtifacts,
  krealogiShowcase,
} from "../data/krealogiGallery";
import CaseStudyNavigation from "../components/CaseStudyNavigation";
import Lightbox from "../components/Lightbox";

function ProjectDetail() {
  const { slug } = useParams();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [slug]);

  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : null;
  const nextProject =
    currentIndex >= 0 && projects.length > 1
      ? projects[(currentIndex + 1) % projects.length]
      : null;
  const previousProject =
    currentIndex >= 0 && projects.length > 1
      ? projects[(currentIndex - 1 + projects.length) % projects.length]
      : null;
  const caseStudy = project?.caseStudy;

  if (!project) {
    return (
      <section className="project-detail app-shell">
        <h2>Project Not Found</h2>
        <Link to="/" className="back-link">
          ← Back to Portfolio
        </Link>
      </section>
    );
  }

  return (
    <div className="project-detail app-shell">
      <Lightbox slug={slug} />
      <Link to="/#projects" className="back-link">
        ← Back to Projects
      </Link>

      <div className="project-detail-layout">
        <CaseStudyNavigation slug={slug} />
        <div className="project-detail-layout__main">
      {/* HERO */}
      <header className="case-study-hero">
        <p className="section-eyebrow">{project.category}</p>

        <h1>{project.title}</h1>

        {caseStudy?.subtitle && (
          <h2>{caseStudy.subtitle}</h2>
        )}

        <p className="case-study-description">
          {project.description}
        </p>

        <div className="case-study-cover">
          <img src={project.image} alt={project.alt} />
        </div>

        {caseStudy && (
          <dl className="project-information" aria-label="Project information">
            {caseStudy.role && (
              <div><dt>Role</dt><dd>{caseStudy.role}</dd></div>
            )}
            <div><dt>Project Type</dt><dd>{project.category}</dd></div>
            {caseStudy.scope?.length > 0 && (
              <div><dt>Scope</dt><dd>{caseStudy.scope.slice(0, 4).join(" · ")}</dd></div>
            )}
          </dl>
        )}
      </header>

      {/* 01 — PROJECT OVERVIEW */}
      <section className="case-study-section">
        <div className="case-study-label">
          <p className="section-eyebrow">01 — OVERVIEW</p>
          <h2>Project Overview</h2>
        </div>

        <div className="case-study-body">
          <p>
            {caseStudy?.overview || project.description}
          </p>
        </div>
      </section>

      {project.slug === "nextapi" &&
        (caseStudy.role || caseStudy.scope?.length > 0) && (
          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">02 — CONTRIBUTION</p>
              <h2>My Role &amp; Responsibilities</h2>
            </div>

            <div className="case-study-body">
              <h3>{caseStudy.role}</h3>
              <ul className="case-study-list">
                {caseStudy.scope?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        )}

      {project.slug === "krealogi" && caseStudy && (
        <>
          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">02 — BACKGROUND</p>
              <h2>Background &amp; Problem</h2>
            </div>
            <div className="case-study-body">
              <p>{caseStudy.backgroundProblem}</p>
              <div className="krealogi-priority-grid">
                <article>
                  <span>01</span>
                  <h3>Order Recording Process</h3>
                </article>
                <article>
                  <span>02</span>
                  <h3>Order Notes</h3>
                </article>
              </div>
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">03 — TEAM CONTRIBUTION</p>
              <h2>My Role &amp; Team Contribution</h2>
            </div>
            <div className="case-study-body">
              <h3>{caseStudy.role}</h3>
              <ul className="case-study-list">
                {caseStudy.scope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="krealogi-note">{caseStudy.teamNote}</p>
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">04 — EMPATHIZE</p>
              <h2>Empathize</h2>
            </div>
            <div className="case-study-body">
              <p>{caseStudy.empathize}</p>
              <p className="krealogi-note">{caseStudy.researchProfile}</p>
              <figure className="krealogi-artifact">
                <img
                  src="/images/projects/krealogi/empathize-secondary-research.png"
                  alt="Krealogi Empathize secondary research"
                  loading="lazy"
                />
                <figcaption>Empathize — Secondary Research</figcaption>
              </figure>
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">05 — DEFINE</p>
              <h2>Define</h2>
            </div>
            <div className="case-study-body">
              <p>{caseStudy.define}</p>
              <div className="krealogi-artifact-grid">
                {krealogiProcessArtifacts
                  .filter((item) =>
                    ["pain-points", "how-might-we", "affinity"].includes(item.id)
                  )
                  .map((artifact) => (
                    <figure className="krealogi-artifact" key={artifact.id}>
                      <img
                        src={artifact.image}
                        alt={`Krealogi ${artifact.title}`}
                        loading="lazy"
                      />
                      <figcaption>{artifact.title}</figcaption>
                    </figure>
                  ))}
              </div>
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">06 — IDEATE</p>
              <h2>Ideate</h2>
            </div>
            <div className="case-study-body">
              <p>{caseStudy.ideate}</p>
              <p className="krealogi-note">{caseStudy.prioritization}</p>
              <div className="krealogi-artifact-grid">
                {krealogiProcessArtifacts
                  .filter((item) =>
                    ["solution-ideas", "prioritization"].includes(item.id)
                  )
                  .map((artifact) => (
                    <figure className="krealogi-artifact" key={artifact.id}>
                      <img
                        src={artifact.image}
                        alt={`Krealogi ${artifact.title}`}
                        loading="lazy"
                      />
                      <figcaption>{artifact.title}</figcaption>
                    </figure>
                  ))}
              </div>
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">07 — PROTOTYPE</p>
              <h2>Prototype</h2>
            </div>
            <div className="case-study-body">
              <ol className="krealogi-process-order">
                {caseStudy.prototypeProcess.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
              <p className="krealogi-note">{caseStudy.prototypeDescription}</p>
              <div className="krealogi-artifact-grid">
                {krealogiPrototypeArtifacts.map((artifact) => (
                  <figure className="krealogi-artifact" key={artifact.id}>
                    <img
                      src={artifact.image}
                      alt={`Krealogi ${artifact.title}`}
                      loading="lazy"
                    />
                    <figcaption>
                      <strong>{artifact.title}</strong>
                      <span>{artifact.description}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
              <div className="krealogi-file-links">
                {caseStudy.prototypeFiles.map((file) => (
                  <a
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={file.title}
                  >
                    {file.title}
                  </a>
                ))}
              </div>
            </div>
          </section>

          <section
            className="design-solution-section"
            aria-labelledby="krealogi-showcase-heading"
          >
            <div className="design-solution-header">
              <p className="section-eyebrow">08 — FINAL UI DESIGN</p>
              <h2 id="krealogi-showcase-heading">Final Design Showcase</h2>
              <p className="design-solution-intro">
                The final design is organized around the two documented core
                features: Catat Pesanan (Order Recording) and Nota Pesanan
                (Order Notes).
              </p>
            </div>
            <div className="krealogi-showcase-grid">
              {krealogiShowcase.map((screen) => (
                <article className="krealogi-screen-card" key={screen.id}>
                  <div className="krealogi-screen-media">
                    <img
                      src={screen.image}
                      alt={`Krealogi ${screen.title}`}
                      loading="lazy"
                    />
                  </div>
                  <div className="krealogi-screen-content">
                    <span>{screen.code}</span>
                    <h3>{screen.title}</h3>
                    <p>{screen.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <a
              className="button-primary krealogi-prototype-link"
              href={caseStudy.prototypeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore Interactive Prototype
            </a>
          </section>

          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">09 — TESTING</p>
              <h2>Usability Testing</h2>
            </div>
            <div className="case-study-body">
              <div className="krealogi-testing-grid">
                <article>
                  <h3>Method</h3>
                  <p>{caseStudy.testing.method}</p>
                </article>
                <article>
                  <h3>Participant</h3>
                  <p>{caseStudy.testing.participant}</p>
                </article>
              </div>
              <p>{caseStudy.testing.description}</p>
              <p className="krealogi-positive">
                <strong>Documented result:</strong> {caseStudy.testing.result}
              </p>
              <p>
                <strong>Suggested improvement:</strong>{" "}
                {caseStudy.testing.improvement}
              </p>
              <p className="krealogi-note">
                This single response should not be generalized to all Krealogi
                users.
              </p>
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">10 — REFLECTION</p>
              <h2>Project Reflection</h2>
            </div>
            <div className="case-study-body">
              <div className="outcome-stack">
                <div className="outcome-block">
                  <h3>Project Outcome</h3>
                  <ul className="case-study-list">
                    {caseStudy.outcome.outcomes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="outcome-block">
                  <h3>Reflection</h3>
                  <ul className="case-study-list">
                    {caseStudy.outcome.reflections.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {project.slug === "bank-jago" && caseStudy && (
        <>
          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">02 — BACKGROUND</p>
              <h2>Background &amp; Problem</h2>
            </div>
            <div className="case-study-body">
              <p>{caseStudy.backgroundProblem}</p>
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">03 — USER UNDERSTANDING</p>
              <h2>User Understanding</h2>
            </div>
            <div className="case-study-body">
              <div className="bank-profile">
                <h3>{caseStudy.targetUser.title}</h3>
                <div className="case-study-tags">
                  {caseStudy.targetUser.profile.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <p className="bank-profile-note">
                  {caseStudy.targetUser.note}
                </p>
              </div>

              <div className="bank-empathy">
                <h3>Empathy Map Themes</h3>
                <ul className="case-study-list">
                  {caseStudy.empathyMap.themes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">04 — COMPETITIVE ANALYSIS</p>
              <h2>Competitive Analysis</h2>
            </div>
            <div className="case-study-body">
              <div className="comparison-table-wrap">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Dimension</th>
                      <th>Superyou by Sequis</th>
                      <th>MyLifeGuard by BCA</th>
                      <th>Alive by Generali</th>
                    </tr>
                  </thead>
                  <tbody>
                    {caseStudy.competitorComparison.map((row) => (
                      <tr key={row.aspect}>
                        <td>{row.aspect}</td>
                        <td>{row.superyou}</td>
                        <td>{row.mylifeguard}</td>
                        <td>{row.alive}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="bank-competitor-note">
                {caseStudy.competitorNote}
              </p>
              <div className="bank-reference-grid">
                <figure>
                  <img
                    src="/images/projects/bank-jago/superyou-sequis.png"
                    alt="Superyou by Sequis competitor reference"
                    loading="lazy"
                  />
                  <figcaption>Superyou by Sequis</figcaption>
                </figure>
                <figure>
                  <img
                    src="/images/projects/bank-jago/mylifeguard-bca.png"
                    alt="MyLifeGuard by BCA competitor reference"
                    loading="lazy"
                  />
                  <figcaption>MyLifeGuard by BCA</figcaption>
                </figure>
              </div>
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">05 — CHALLENGE</p>
              <h2>Design Challenge</h2>
            </div>
            <div className="case-study-body">
              <p>{caseStudy.challenge}</p>
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">06 — PROPOSED SOLUTION</p>
              <h2>Design Solution</h2>
            </div>
            <div className="case-study-body">
              <p>{caseStudy.solution}</p>
              <div className="process-list bank-process-list">
                {caseStudy.designProcess.map((step) => (
                  <article className="process-item" key={step.number}>
                    <span className="process-number">{step.number}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">07 — STYLEGUIDE</p>
              <h2>UI Styleguide</h2>
            </div>
            <div className="case-study-body">
              <p>
                The original documentation includes separate typography and
                color references. The project uses these source visuals without
                inferred design-token specifications.
              </p>
              <div className="bank-reference-grid bank-styleguide-grid">
                {bankjagoStyleguide.map((item) => (
                  <figure key={item.id}>
                    <img
                      src={item.image}
                      alt={`Jago Last Wish ${item.title} styleguide`}
                      loading="lazy"
                    />
                    <figcaption>{item.title}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <section
            className="design-solution-section"
            aria-labelledby="bank-showcase-heading"
          >
            <div className="design-solution-header">
              <p className="section-eyebrow">08 — FINAL UI DESIGN</p>
              <h2 id="bank-showcase-heading">Design Showcase</h2>
              <p className="design-solution-intro">
                The original high-fidelity interface journey is organized into
                the documented product, registration, personalization, payment,
                and management screens.
              </p>
            </div>
            <div className="bank-showcase-grid">
              {bankjagoShowcase.map((screen) => (
                <article className="bank-screen-card" key={screen.id}>
                  <div className="bank-screen-media">
                    <img
                      src={screen.image}
                      alt={`Jago Last Wish ${screen.title}`}
                      loading="lazy"
                    />
                  </div>
                  <div className="bank-screen-content">
                    <span className="bank-screen-code">{screen.code}</span>
                    <h3>{screen.title}</h3>
                    <p>{screen.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">09 — PROTOTYPE</p>
              <h2>Interactive Prototype</h2>
            </div>
            <div className="case-study-body">
              <p>
                The original project documentation provides an interactive
                Figma prototype for the Jago Last Wish interface.
              </p>
              <a
                className="button-primary bank-prototype-link"
                href={caseStudy.prototypeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore Interactive Prototype
              </a>
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-label">
              <p className="section-eyebrow">10 — REFLECTION</p>
              <h2>Project Reflection</h2>
            </div>
            <div className="case-study-body">
              <div className="outcome-stack">
                <div className="outcome-block">
                  <h3>Project Outcome</h3>
                  <ul className="case-study-list">
                    {caseStudy.reflection.outcomes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="outcome-block">
                  <h3>Reflection</h3>
                  <ul className="case-study-list">
                    {caseStudy.reflection.reflections.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {caseStudy && (
        <>
          {/* OPTIONAL — BACKGROUND & PROBLEM */}
          {project.slug !== "bank-jago" &&
            project.slug !== "krealogi" &&
            caseStudy.backgroundProblem && (
            <section className="case-study-section">
              <div className="case-study-label">
                <p className="section-eyebrow">
                  {project.slug === "nextapi"
                    ? "03 — BACKGROUND"
                    : "BACKGROUND & PROBLEM"}
                </p>
                <h2>Background &amp; Problem</h2>
              </div>

              <div className="case-study-body">
                <p>{caseStudy.backgroundProblem}</p>
              </div>
            </section>
          )}

          {/* OPTIONAL — RESEARCH & DISCOVERY */}
          {caseStudy.researchDiscovery && (
            <section className="case-study-section">
              <div className="case-study-label">
                <p className="section-eyebrow">
                  {project.slug === "nextapi"
                    ? "04 — RESEARCH"
                    : "RESEARCH & DISCOVERY"}
                </p>
                <h2>Research &amp; Discovery</h2>
              </div>

              <div className="case-study-body">
                <p>{caseStudy.researchDiscovery}</p>
              </div>
            </section>
          )}

          {/* OPTIONAL — COMPETITOR ANALYSIS */}
          {project.slug === "nextapi" &&
            caseStudy.competitorComparison?.length > 0 && (
            <section className="case-study-section">
              <div className="case-study-label">
                <p className="section-eyebrow">
                  {project.slug === "nextapi"
                    ? "05 — COMPARISON"
                    : "COMPETITOR ANALYSIS"}
                </p>
                <h2>Competitor Analysis</h2>
              </div>

              <div className="case-study-body">
                <div className="comparison-table-wrap">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>NextAPI</th>
                        <th>AWS Cloud</th>
                        <th>Microsoft Azure AD</th>
                      </tr>
                    </thead>
                    <tbody>
                      {caseStudy.competitorComparison.map((row) => (
                        <tr key={row.aspect}>
                          <td>{row.aspect}</td>
                          <td>{row.nextapi}</td>
                          <td>{row.aws}</td>
                          <td>{row.azure}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {/* OPTIONAL — PERSONA & JOURNEY */}
          {(caseStudy.persona || caseStudy.userJourney) && (
            <section className="case-study-section">
              <div className="case-study-label">
                <p className="section-eyebrow">
                  {project.slug === "nextapi"
                    ? "06 — USER CONTEXT"
                    : "USER CONTEXT"}
                </p>
                <h2>User Persona &amp; Journey</h2>
              </div>

              <div className="case-study-body">
                {caseStudy.persona && (
                  <article className="persona-card">
                    <div className="persona-header">
                      <span className="persona-avatar" aria-hidden="true">
                        HR
                      </span>
                      <div>
                        <h3>{caseStudy.persona.name}</h3>
                        <p>{caseStudy.persona.role}</p>
                      </div>
                    </div>
                    <p>{caseStudy.persona.description}</p>

                    <div className="persona-columns">
                      <div>
                        <h4>Challenges</h4>
                        <ul className="case-study-list">
                          {caseStudy.persona.challenges.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4>Needs</h4>
                        <ul className="case-study-list">
                          {caseStudy.persona.needs.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                )}

                {caseStudy.userJourney && (
                  <div className="journey-block">
                    <h3>{caseStudy.userJourney.title}</h3>
                    <div className="journey-steps">
                      {caseStudy.userJourney.steps.map((step) => (
                        <article className="journey-step" key={step.number}>
                          <span>{step.number}</span>
                          <div>
                            <h4>{step.title}</h4>
                            <p>{step.description}</p>
                          </div>
                        </article>
                      ))}
                    </div>
                    <div className="journey-ideas">
                      <h4>Design ideas</h4>
                      <div className="case-study-tags">
                        {caseStudy.userJourney.designIdeas.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* 03 — MY ROLE */}
          {project.slug !== "nextapi" &&
            project.slug !== "krealogi" &&
            (caseStudy.role || caseStudy.scope?.length > 0) && (
            <section className="case-study-section">
              <div className="case-study-label">
                <p className="section-eyebrow">
                  02 — CONTRIBUTION
                </p>
                <h2>My Role & Responsibilities</h2>
              </div>

              <div className="case-study-body">
                <h3>{caseStudy.role}</h3>

                <ul className="case-study-list">
                  {caseStudy.scope?.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* 04 — DESIGN CHALLENGE */}
          {project.slug !== "bank-jago" &&
            caseStudy.challenge && (
            <section className="case-study-section">
              <div className="case-study-label">
                <p className="section-eyebrow">
                  {project.slug === "nextapi" ? "07 — CHALLENGE" : "03 — CHALLENGE"}
                </p>
                <h2>Design Challenge</h2>
              </div>

              <div className="case-study-body">
                <p>{caseStudy.challenge}</p>
              </div>
            </section>
          )}

          {/* 05 — DESIGN PROCESS */}
          {caseStudy.process?.length > 0 && (
            <section className="case-study-section">
              <div className="case-study-label">
                <p className="section-eyebrow">
                  {project.slug === "nextapi" ? "08 — PROCESS" : "04 — PROCESS"}
                </p>
                <h2>Design Process</h2>
              </div>

              <div className="case-study-body">
                <div className="process-list">
                  {caseStudy.process.map((step) => (
                    <article
                      className="process-item"
                      key={step.number}
                    >
                      <span className="process-number">
                        {step.number}
                      </span>

                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* NEXTAPI DESIGN SOLUTION & KEY SCREENS */}
          {project.slug === "nextapi" && (
            <section
              className="design-solution-section"
              aria-labelledby="nextapi-design-solution-heading"
            >
              <div className="design-solution-header">
                <p className="section-eyebrow">
                  {project.slug === "nextapi" ? "09 — DESIGN SOLUTION" : "DESIGN SOLUTION"}
                </p>
                <h2 id="nextapi-design-solution-heading">
                  Design Solution &amp; Key Screens
                </h2>
                <p className="design-solution-intro">
                  {nextapiDesignSolution.intro}
                </p>
              </div>

              <div className="design-groups">
                {nextapiDesignSolution.groups.map((group) => (
                  <div
                    className={`design-group design-group--${group.variant}`}
                    key={group.id}
                  >
                    <div className="design-group-header">
                      <div className="design-group-title-row">
                        <span className="design-group-code">
                          {group.code}
                        </span>
                        <h3>{group.title}</h3>
                        <span className="design-group-count">
                          {group.countLabel}
                        </span>
                      </div>
                      <p className="design-group-description">
                        {group.description}
                      </p>
                    </div>

                    <div
                      className={`design-screens-grid design-screens-grid--${group.variant}`}
                    >
                      {group.items.map((screen) => (
                        <article
                          className={`screen-card screen-card--${group.variant}`}
                          key={screen.id}
                        >
                          <div className="screen-media">
                            <img
                              src={screen.image}
                              alt={`NextAPI ${screen.title} screen`}
                              loading="lazy"
                            />
                          </div>

                          <div className="screen-content">
                            <h4>{screen.title}</h4>
                            <dl className="screen-details">
                              <div className="screen-detail-block">
                                <dt>Purpose</dt>
                                <dd>{screen.purpose}</dd>
                              </div>
                              <div className="screen-detail-block">
                                <dt>Visible Interface Elements</dt>
                                <dd>
                                  <ul className="screen-considerations-list">
                                    {screen.visibleElements.map((point) => (
                                      <li key={point}>{point}</li>
                                    ))}
                                  </ul>
                                </dd>
                              </div>
                            </dl>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* NEXTCLUSTER DESIGN SOLUTION & KEY SCREENS */}
          {project.slug === "nextcluster" && (
            <section
              className="design-solution-section"
              aria-labelledby="design-solution-heading"
            >
              <div className="design-solution-header">
                <p className="section-eyebrow">05 — DESIGN SOLUTION</p>
                <h2 id="design-solution-heading">
                  Design Solution &amp; Key Screens
                </h2>
                <p className="design-solution-intro">
                  {nextclusterDesignSolution.intro}
                </p>
              </div>

              <div className="design-groups">
                {nextclusterDesignSolution.groups.map((group) => (
                  <div
                    className={`design-group design-group--${group.variant}`}
                    key={group.id}
                  >
                    <div className="design-group-header">
                      <div className="design-group-title-row">
                        <span className="design-group-code">
                          {group.code}
                        </span>
                        <h3>{group.title}</h3>
                        <span className="design-group-count">
                          {group.countLabel}
                        </span>
                      </div>
                      <p className="design-group-description">
                        {group.description}
                      </p>
                    </div>

                    <div
                      className={`design-screens-grid design-screens-grid--${group.variant}`}
                    >
                      {group.items.map((screen) => (
                        <article
                          className={`screen-card screen-card--${group.variant}`}
                          key={screen.id}
                        >
                          <div className="screen-media">
                            <img
                              src={screen.image}
                              alt={`NextCluster ${screen.title} screen`}
                              loading="lazy"
                            />
                          </div>

                          <div className="screen-content">
                            <div className="screen-meta">
                              <span
                                className={`contribution-badge contribution-badge--${group.variant}`}
                              >
                                {screen.contributionCategory}
                              </span>
                            </div>

                            <h4>{screen.title}</h4>

                            <dl className="screen-details">
                              <div className="screen-detail-block">
                                <dt>Purpose</dt>
                                <dd>{screen.purpose}</dd>
                              </div>

                              <div className="screen-detail-block">
                                <dt>Design Considerations</dt>
                                <dd>
                                  <ul className="screen-considerations-list">
                                    {screen.designConsiderations.map(
                                      (point, index) => (
                                        <li key={index}>{point}</li>
                                      )
                                    )}
                                  </ul>
                                </dd>
                              </div>

                              <div className="screen-detail-block">
                                <dt>My Contribution</dt>
                                <dd>{screen.myContribution}</dd>
                              </div>
                            </dl>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 06 — DESIGN FOCUS */}
          {caseStudy.designFocus?.length > 0 && (
            <section className="case-study-section">
              <div className="case-study-label">
                <p className="section-eyebrow">
                  {project.slug === "nextapi"
                    ? "10 — DESIGN FOCUS"
                    : "06 — DESIGN DIRECTION"}
                </p>
                <h2>Design Focus</h2>
              </div>

              <div className="case-study-body">
                {caseStudy.designFocusSummary && (
                  <p className="case-study-tags-intro">
                    {caseStudy.designFocusSummary}
                  </p>
                )}

                <div className="case-study-tags">
                  {caseStudy.designFocus.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 07 — PLATFORM CONTEXT */}
          {caseStudy.platform?.length > 0 && (
            <section className="case-study-section">
              <div className="case-study-label">
                <p className="section-eyebrow">
                  {project.slug === "nextapi"
                    ? "11 — PLATFORM CONTEXT"
                    : "07 — TECHNOLOGY CONTEXT"}
                </p>
                <h2>Platform Context</h2>
              </div>

              <div className="case-study-body">
                {caseStudy.platformSummary && (
                  <p className="case-study-tags-intro">
                    {caseStudy.platformSummary}
                  </p>
                )}

                <div className="case-study-tags">
                  {caseStudy.platform.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 08 — PROJECT OUTCOME & REFLECTION */}
          {project.slug !== "krealogi" &&
            caseStudy.outcome && (
            <section className="case-study-section">
              <div className="case-study-label">
                <p className="section-eyebrow">
                  {project.slug === "nextapi"
                    ? "12 — OUTCOME & REFLECTION"
                    : "08 — OUTCOME & REFLECTION"}
                </p>
                <h2>Project Outcome &amp; Reflection</h2>
              </div>

              <div className="case-study-body">
                <div className="outcome-stack">
                  <div className="outcome-block">
                    <h3>Project Outcome</h3>
                    <ul className="case-study-list">
                      {caseStudy.outcome.outcomes?.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="outcome-block">
                    <h3>Reflection</h3>
                    <ul className="case-study-list">
                      {caseStudy.outcome.reflections?.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* OTHER PROJECT GALLERY */}
          {project.slug !== "nextcluster" &&
            caseStudy.gallery?.length > 0 && (
              <section className="case-study-gallery">
                <div className="gallery-header">
                  <p className="section-eyebrow">
                    VISUAL EXPLORATION
                  </p>
                  <h2>Design Gallery</h2>
                </div>

                <div className="gallery-grid">
                  {caseStudy.gallery.map((item) => (
                    <figure
                      className="gallery-item"
                      key={item.src}
                    >
                      <div className="gallery-image">
                        <img
                          src={item.src}
                          alt={item.alt}
                          loading="lazy"
                        />
                      </div>

                      <figcaption>
                        {item.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}
        </>
      )}

      {/* FOOTER NAVIGATION */}
      <nav className="case-study-footer" aria-label="Case study navigation">
        {previousProject && (
          <Link
            to={`/projects/${previousProject.slug}`}
            className="footer-nav-link"
          >
            ← Previous Project: {previousProject.title}
          </Link>
        )}

        <Link to="/#projects" className="footer-nav-link">
          ← Back to All Projects
        </Link>

        {nextProject && (
          <Link
            to={`/projects/${nextProject.slug}`}
            className="footer-nav-link footer-nav-link--next"
          >
            Next Project: {nextProject.title} →
          </Link>
        )}
      </nav>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetail;

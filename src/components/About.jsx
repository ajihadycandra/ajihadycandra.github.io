const experiences = [
  {
    role: "UI/UX Designer Intern",
    company: "PT Toko Rumahan Indonesia",
    period: "Mar – Sep 2023",
    highlights: [
      "Designed user flows, wireframes, prototypes, and interface designs for NextPlatform products.",
      "Collaborated with developers and stakeholders during design development.",
    ],
  },
  {
    role: "MIS Administrator",
    company: "PPPPTK TK dan PLB",
    period: "Dec 2018 – Jun 2022",
    highlights: [
      "Managed program data, reports, and administrative documentation.",
      "Supported LMS administration, class activities, and schedules.",
    ],
  },
  {
    role: "Admin Maintenance",
    company: "PT Indo Apparel Machinery",
    period: "Jan – Jun 2018",
    highlights: [
      "Managed equipment inventory, spareparts, procurement, and stock opname.",
      "Maintained technician schedules and maintenance records.",
    ],
  },
];

function About() {
  return (
    <section
      className="about-experience-section border-b border-line py-14 sm:py-18 lg:py-22"
      id="about"
    >
      <div className="about-experience-heading">
        <p className="about-experience-eyebrow">
          <span aria-hidden="true" className="about-experience-icon" />
          <span>About &amp; Experience</span>
        </p>
        <h2 className="about-experience-title">
          Background &amp; Career Journey
        </h2>
      </div>

      <div className="about-experience-layout">
        <article className="about-profile">
          <p className="about-profile-label">
            Professional Profile
          </p>
          <h3 className="about-profile-title">
            Operations, systems, and interface design.
          </h3>
          <p className="about-profile-description">
            Experience across administrative operations, information systems,
            and UI/UX design—from maintenance administration and public-sector
            MIS programs to a product design internship. Focused on structured
            data, cross-team coordination, and clear digital interfaces.
          </p>
        </article>

        <section
          aria-labelledby="work-experience-heading"
          className="about-work"
        >
          <div className="about-work-header">
            <h3 id="work-experience-heading">
              Work Experience
            </h3>
            <p>
              {experiences.length.toString().padStart(2, "0")} ROLES
            </p>
          </div>

          <div className="about-work-list">
            {experiences.map((item) => (
              <article className="about-work-item" key={item.role}>
                <p className="about-work-period">
                  {item.period}
                </p>

                <div className="about-work-details">
                  <h4 className="about-work-role">
                    {item.role}
                  </h4>
                  <p className="about-work-company">
                    {item.company}
                  </p>

                  <ul className="about-work-highlights">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>
                        <span
                          className="about-work-dot"
                          aria-hidden="true"
                        >
                          <svg aria-hidden="true" viewBox="0 0 16 16">
                            <circle cx="8" cy="8" r="3" />
                          </svg>
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

export default About;

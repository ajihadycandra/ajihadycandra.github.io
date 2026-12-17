
const experiences = [
  {
    number: "01",
    role: "UI/UX Designer (Intern)",
    company: "PT Toko Rumahan Indonesia",
    period: "March 2023 – September 2023",
    description:
      "Designed feature interfaces and refined existing product pages with the team.",
    responsibilities: [
      "Designed new pages and feature interfaces from project requirements and team discussions.",
      "Redesigned and refined existing interfaces.",
      "Developed user flows, wireframes, prototypes, and high-fidelity UI designs.",
      "Collaborated with product managers and developers.",
      "Iterated on designs based on team feedback.",
    ],
  },
  {
    number: "02",
    role: "MIS Administrator",
    company: "PPPPTK dan PLB",
    period: "December 2018 – June 2022",
    description:
      "Supported data and information administration across educational programs.",
    responsibilities: [
      "Managed program administrative data and information.",
      "Processed and maintained program administration records.",
      "Managed LMS classes, activities, and schedules.",
      "Prepared administrative reports and program summaries.",
      "Supported administrative and operational program activities.",
    ],
  },
  {
    number: "03",
    role: "Admin Maintenance",
    company: "PT Indo Apparel Machinery",
    period: "January 2018 – June 2018",
    description:
      "Supported equipment, spare-part, and maintenance administration.",
    responsibilities: [
      "Maintained equipment and spare-part inventory records.",
      "Monitored stock, procurement requirements, and physical stock counts (stock opname).",
      "Coordinated technician schedules and maintenance activities.",
      "Maintained maintenance records and administrative reports.",
      "Supported customer follow-up when required.",
    ],
  },
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="section-heading">
        <p className="section-eyebrow">CAREER JOURNEY</p>
        <h2>Work Experience</h2>
        <p>My professional experience and responsibilities.</p>
      </div>

      <div className="experience-list">
        {experiences.map((item) => (
          <article
            className={`experience-entry${item.number === "01" ? " experience-entry--featured" : ""}`}
            key={item.number}
          >
            <div className="experience-meta">
              <span className="experience-index" aria-hidden="true">
                {item.number}
              </span>
              <p className="experience-period">{item.period}</p>
            </div>

            <div className="experience-details">
              <h3>{item.role}</h3>
              <h4>{item.company}</h4>
              <p>{item.description}</p>

              <ul>
                {item.responsibilities.map((task, i) => (
                  <li key={i}>{task}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;

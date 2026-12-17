
const skillGroups = [
  {
    title: "Administration & Operations",
    skills: [
      "Data Processing",
      "Data Entry",
      "Administrative Support",
      "Inventory Management",
      "Operational Coordination",
      "Microsoft Excel",
      "Google Sheets",
    ],
  },
  {
    title: "Information Systems",
    skills: [
      "Management Information Systems",
      "Learning Management Systems",
      "Microsoft Word",
      "Digital Tools",
    ],
  },
  {
    title: "UI/UX Design",
    skills: [
      "Information Architecture",
      "User Flow",
      "Wireframing",
      "Prototyping",
      "High-Fidelity Design",
      "Figma",
      "Adobe XD",
    ],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="section-heading">
        <p className="section-eyebrow">MY CAPABILITIES</p>
        <h2>Skills & Expertise</h2>
        <p>Tools and skills I use in my work.</p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.title}>
            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;


function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-layout">
        <div className="about-heading">
          <p className="section-eyebrow">GET TO KNOW ME</p>
          <h2>About Me</h2>
        </div>

        <div className="about-content">
          <p>
            I graduated in Informatics Engineering from Universitas Pasundan
            and have worked across operational administration, information
            systems management, and UI/UX design.
          </p>

          <p>
            I enjoy working with digital tools, organizing information, and
            translating requirements into structured solutions and
            user-friendly interfaces.
          </p>
        </div>
      </div>

      <ul className="about-focus-list" aria-label="Professional focus areas">
        <li>Administration &amp; Operations</li>
        <li>Information Systems</li>
        <li>UI/UX Design</li>
      </ul>
    </section>
  );
}

export default About;

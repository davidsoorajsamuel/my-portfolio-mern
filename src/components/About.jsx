import Section from "./Section.jsx";
import { about } from "../content.js";

function About() {
  return (
    <Section id="about" title="About">
      {about.map((paragraph, index) => (
        <p key={index} className="about-text">
          {paragraph}
        </p>
      ))}
    </Section>
  );
}

export default About;

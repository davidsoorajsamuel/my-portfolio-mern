import Section from "./Section.jsx";
import { skills } from "../content.js";

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <ul className="skills">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </Section>
  );
}

export default Skills;

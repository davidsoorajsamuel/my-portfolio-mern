import Section from "./Section.jsx";
import { projects } from "../content.js";

function Projects() {
  return (
    <Section id="projects"  title="Projects">
      <ol className="projects">
        {projects.map((project, index) => (
          <li key={index} className="project">
            {/* Shows 01, 02, 03 ... */}
            <span className="project-index">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="project-main">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="project-tech">{project.tech.join(" · ")}</p>
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              GitHub ↗
            </a>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export default Projects;

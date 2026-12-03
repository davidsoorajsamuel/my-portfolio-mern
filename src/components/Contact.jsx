import Section from "./Section.jsx";
import { contact } from "../content.js";

function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="contact-lead">
        Have a question or want to connect? Feel free to reach out!
      </p>
      <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=davidsoorajsamuel@gmail.com`} target="_blank" rel="noreferrer" className="contact-email">
        davidsoorajsamuel@gmail.com
      </a>
      <div className="contact-links">
        <a href={contact.github} target="_blank" rel="noreferrer" className="text-link">
          GitHub ↗
        </a>
        <a href={contact.linkedin} target="_blank" rel="noreferrer" className="text-link">
          LinkedIn ↗
        </a>
      </div>
    </Section>
  );
}

export default Contact;

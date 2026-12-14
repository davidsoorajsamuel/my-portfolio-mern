import { profile, contact } from "../content.js";
import profilePhoto from "../assets/profile.jpg";

function Hero() {
  return (
    <section id="top" className="hero container">
      <div className="hero-text">
        <p className="eyebrow">{profile.detail}</p>
        <h1 className="hero-name">{profile.name}</h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-intro">{profile.intro}</p>

        <div className="hero-actions">
          <a href="#projects" className="button">
            See my work
          </a>
          <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=davidsoorajsamuel@gmail.com`} target="_blank"className="text-link">
            Email me →
          </a>
        </div>
      </div>

      <div className="hero-photo">
        <img src={profilePhoto} alt={`Photo of ${profile.name}`} />
      </div>
    </section>
  );
}

export default Hero;

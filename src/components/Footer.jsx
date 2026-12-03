import { profile } from "../content.js";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer container">
      <span>© {year} {profile.name}</span>
      <a href="#top" className="text-link">
        Back to top ↑
      </a>
    </footer>
  );
}

export default Footer;

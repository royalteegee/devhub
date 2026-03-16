import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">Dev<span>Hub</span></span>
          <p>Learning deployment, one layer at a time.</p>
        </div>
        <nav className="footer__nav">
          <Link to="/">Home</Link>
          <Link to="/articles">Articles</Link>
          <Link to="/team">Team</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <p className="footer__copy">© {new Date().getFullYear()} DevHub. Built with React.</p>
      </div>
    </footer>
  );
}

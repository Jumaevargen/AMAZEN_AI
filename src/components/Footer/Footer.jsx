import { Link } from "react-router-dom";
import { footerLinks } from "../../data/catalogData";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  PinterestIcon,
} from "../icons";
import "./Footer.scss";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__col footer__col--brand">
          <Link to="/" className="footer__logo">
            <span className="footer__logo-mark">A</span>
            <span className="footer__logo-text">AMAZEN</span>
          </Link>
          <p className="footer__tagline">
            Trendy pieces, timeless style. Everything you need to look and
            feel your best.
          </p>
        </div>

        {Object.entries(footerLinks).map(([title, links]) => (
          <div className="footer__col" key={title}>
            <h3 className="footer__col-title">{title}</h3>
            <ul>
              {links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer__col">
          <h3 className="footer__col-title">Follow Us</h3>
          <div className="footer__social">
            <a href="#" aria-label="Facebook"><FacebookIcon /></a>
            <a href="#" aria-label="Instagram"><InstagramIcon /></a>
            <a href="#" aria-label="TikTok"><TikTokIcon /></a>
            <a href="#" aria-label="Pinterest"><PinterestIcon /></a>
          </div>
          <p className="footer__col-subtitle">Download our app</p>
          <div className="footer__app-badges">
            <span className="footer__app-badge">App Store</span>
            <span className="footer__app-badge">Google Play</span>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} Amazen. All rights reserved.</p>
      </div>
    </footer>
  );
}

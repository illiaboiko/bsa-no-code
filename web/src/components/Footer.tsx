import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <Link to="/" className={styles.brand}>
            <img src="/logo.svg" alt="" className={styles.logo} />
            <span>StayFinder</span>
          </Link>
          <p className={styles.tagline}>Find your perfect stay, anywhere in the world.</p>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Explore</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/search">Search apartments</Link>
            </li>
            <li>
              <Link to="/admin/login">Admin login</Link>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Company</h4>
          <ul>
            <li>
              <a href="#about">About us</a>
            </li>
            <li>
              <a href="#careers">Careers</a>
            </li>
            <li>
              <a href="#help">Help center</a>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Contact</h4>
          <ul>
            <li>
              <a href="mailto:hello@stayfinder.com">hello@stayfinder.com</a>
            </li>
            <li>
              <a href="tel:+18005551234">+1 (800) 555-1234</a>
            </li>
            <li>123 Market Street, San Francisco, CA</li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <span>&copy; {new Date().getFullYear()} StayFinder. All rights reserved.</span>
      </div>
    </footer>
  );
}

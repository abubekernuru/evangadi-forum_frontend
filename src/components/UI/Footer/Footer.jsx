import React from 'react';
import { Link } from 'react-router-dom';
import classes from './Footer.module.css';
import logo from '../../../assets/images/evangai-logo.png';

const Footer = () => {
  return (
    <footer className={classes.footer}>
      <div className={classes.footerContainer}>
        {/* Logo Section */}
        <div className={classes.logoSection}>
          <img src={logo} alt="Evangadi Forum" className={classes.footerLogo} />
        </div>

        {/* Links Section */}
        <div className={classes.linksSection}>
          <div className={classes.footerLinks}>
            <Link to="/about" className={classes.footerLink}>About Us</Link>
            <Link to="/how-it-works" className={classes.footerLink}>How it works</Link>
            <Link to="/contact" className={classes.footerLink}>Contact</Link>
          </div>
        </div>

        {/* Social Media Section */}
        <div className={classes.socialSection}>
          <div className={classes.socialLinks}>
            {/* Facebook */}
            <a href="/" className={classes.socialLink} aria-label="Facebook">
              <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>

            {/* Twitter (X) */}
            <a href="https://x.com/abubekernuruk" className={classes.socialLink} aria-label="Twitter">
              <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/abubeker-nuru-861815251/"
              className={classes.socialLink}
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4.98 3.5C3.34 3.5 2 4.84 2 6.48c0 1.63 1.34 2.97 2.98 2.97s2.98-1.34 2.98-2.97C7.96 4.84 6.62 3.5 4.98 3.5zM2.4 9.72h5.16V21H2.4V9.72zM9.68 9.72h4.95v1.54h.07c.69-1.31 2.37-2.69 4.88-2.69 5.22 0 6.18 3.44 6.18 7.91V21h-5.16v-5.83c0-1.39-.03-3.18-1.94-3.18-1.94 0-2.23 1.52-2.23 3.07V21H9.68V9.72z"/>
              </svg>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/abubekernuru"
              className={classes.socialLink}
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.17c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.85 1.24 1.85 1.24 1.07 1.83 2.81 1.31 3.49 1.01.11-.78.42-1.31.76-1.61-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.1-3.18 0 0 1-.32 3.28 1.23a11.4 11.4 0 013.02-.41c1.02 0 2.05.14 3.02.41 2.28-1.55 3.28-1.23 3.28-1.23.64 1.66.23 2.88.1 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.83.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className={classes.footerBottom}>
        <p>&copy; 2025 Evangadi Forum. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

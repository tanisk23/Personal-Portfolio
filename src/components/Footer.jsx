import "./Footer.css";

// 1. `noopener` prevents the new page from accessing the opening page's `window.opener` object, protecting against Tabnabbing phishing attacks.
// 2. `noreferrer` prevents sending referrer info to the new page for privacy and security.

function Footer() {
  return (
    <footer className="footer">
      <div className="social-links">
        <a href="mailto:tanishashaw169@gmail.com">Gmail</a>
        <a href="https://github.com/tanisk23" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/tanisha-kumari-542a4028a/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
      <p className="copyright">&copy; {new Date().getFullYear()} Tanisha Kumari. All rights reserved.</p>
    </footer>
  );
}

export default Footer;

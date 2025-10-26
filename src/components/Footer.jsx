function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-content">
        <h3 className="footer-title">Let's Connect</h3>
        <div className="footer-socials">
          {/* === GitHub === */}
          <a
            href="https://github.com/ninawidianti"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="GitHub"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
              alt="GitHub"
              className="social-icon"
            />
          </a>

          {/* === Figma === */}
          <a
            href="https://www.figma.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="Figma"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
              alt="Figma"
              className="social-icon"
            />
          </a>

          {/* === Instagram === */}
          <a
            href="https://www.instagram.com/nwdntii"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="Instagram"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/174/174855.png"
              alt="Instagram"
              className="social-icon"
            />
          </a>

          {/* === Email === */}
          <a
            href="mailto:nwidianti31@gmail.com"
            className="social-link"
            aria-label="Email"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/732/732200.png"
              alt="Email"
              className="social-icon"
            />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-subtitle">
          Crafted with precision using React.js — modern, fast, and scalable.
        </p>
        <p>© {new Date().getFullYear()} Nina Widianti. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;

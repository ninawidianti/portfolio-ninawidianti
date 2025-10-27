import React, { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <h1 className="logo">Portfolio</h1>

      {/* Tombol Hamburger di kanan */}
      <div className={`hamburger ${menuOpen ? "active" : ""}`} onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Navigasi */}
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li><a href="#hero" onClick={closeMenu}>Home</a></li>
        <li><a href="#about" onClick={closeMenu}>About</a></li>
        <li><a href="#projects" onClick={closeMenu}>Projetcs</a></li>
        <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
      </ul>

      {/* Tombol hanya tampil di desktop */}
      <a href="#contact" className="btn-contact desktop-only">Contact Now</a>
    </nav>
  );
}

export default Navbar;

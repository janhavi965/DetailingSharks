import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <a href="#home" className="brand" onClick={closeMenu}>
        <span className="brand-mark">DS</span>
        <span className="brand-name">
          THE DETAILING
          <strong>SHARKS</strong>
        </span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        ☰
      </button>

      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        <a href="/admin" onClick={closeMenu}>
          Admin
        </a>
        <a href="#home" onClick={closeMenu}>
          Home
        </a>
        <a href="#about" onClick={closeMenu}>
          About
        </a>
        <a href="#services" onClick={closeMenu}>
          Services
        </a>
        <a href="#gallery" onClick={closeMenu}>
          Gallery
        </a>
        <a href="#contact" onClick={closeMenu}>
          Contact
        </a>

        <a href="#booking" className="nav-booking" onClick={closeMenu}>
          Book Now
        </a>
      </nav>
    </header>
  );
}

export default Navbar;

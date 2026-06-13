import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import "./Navbar.css";
import logo from '../../assets/logo.jpg';

const Navbar = () => {
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    // If already on home page, scroll directly
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    } else {
      // Navigate to home first, then scroll after page loads
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  return (
    <nav className="navbar">
      <ul className="nav-links">

        <li className="logo-item">
          <Link to="/">
            <img src={logo} alt="Logo" className="logo-img" />
          </Link>
        </li>

        <li className="nav-item" onClick={() => scrollToSection("home")}>Home</li>
        <li className="nav-item" onClick={() => scrollToSection("about")}>About</li>
        <li className="nav-item" onClick={() => scrollToSection("achievements")}>Achievements</li>
        <li className="nav-item" onClick={() => scrollToSection("masters")}>Masters</li>
        <li className="nav-item" onClick={() => scrollToSection("branches")}>Branches</li>
        <li className="nav-item" onClick={() => scrollToSection("contact")}>Contact</li>

      </ul>
    </nav>
  );
};

export default Navbar;
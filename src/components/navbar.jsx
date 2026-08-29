import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, Moon, Sun, LogOut } from "lucide-react";
import { ThemeContext } from "../Context/ThemeContext";
import "../styles/navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  
  const isAuthenticated = localStorage.getItem("skillmate-user") !== null;
  const user = isAuthenticated ? JSON.parse(localStorage.getItem("skillmate-user")) : null;

  const handleLogout = () => {
    localStorage.removeItem("skillmate-user");
    localStorage.removeItem("skillmate-token");
    navigate("/");
    setIsOpen(false);
  };

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <div className="logo-icon">SM</div>
          <span className="logo-text">SkillMate</span>
        </Link>

        {/* Hamburger Menu Button */}
        <button 
          className="hamburger" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Navigation Links */}
        <div className={`nav-menu ${isOpen ? "active" : ""}`}>
          {!isAuthenticated ? (
            <>
              <Link to="/" className="nav-link" onClick={closeMenu}>
                Home
              </Link>
              <Link to="/about" className="nav-link" onClick={closeMenu}>
                About
              </Link>
              <Link to="/contact" className="nav-link" onClick={closeMenu}>
                Contact
              </Link>
              <div className="nav-auth-buttons">
                <Link to="/login" className="nav-link" onClick={closeMenu}>
                  Login
                </Link>
                <Link to="/register" className="signup-btn" onClick={closeMenu}>
                  Get Started
                </Link>
              </div>
            </>
          ) : (
            <>
              <Link to="/dashboard" className="nav-link" onClick={closeMenu}>
                Dashboard
              </Link>
              <Link to="/students" className="nav-link" onClick={closeMenu}>
                Find Students
              </Link>
              <Link to="/projects" className="nav-link" onClick={closeMenu}>
                Projects
              </Link>
              <Link to="/team-finder" className="nav-link" onClick={closeMenu}>
                Team Finder
              </Link>
              <Link to="/connections" className="nav-link" onClick={closeMenu}>
                Connections
              </Link>
              <Link to="/messages" className="nav-link" onClick={closeMenu}>
                Messages
              </Link>
              <Link to="/profile" className="nav-link" onClick={closeMenu}>
                Profile
              </Link>
              <button className="nav-link logout-btn" onClick={handleLogout}>
                <LogOut size={18} />
                Logout
              </button>
            </>
          )}

          {/* Theme Toggle Mobile */}
          <button 
            className="theme-toggle-mobile" 
            onClick={() => {
              toggleTheme();
              closeMenu();
            }}
            title="Toggle theme"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            <span>{darkMode ? "Light" : "Dark"}</span>
          </button>
        </div>

        {/* Theme Toggle Desktop */}
        <button 
          className="theme-toggle-desktop" 
          onClick={toggleTheme} 
          title="Toggle theme"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

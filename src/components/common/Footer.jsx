import React from "react";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "var(--card-background)",
        padding: "2rem 1rem",
        boxShadow: "0 -2px 8px var(--shadow)",
        marginTop: "3rem",
      }}
    >
      <div className="container" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "1rem" }}>
        <div style={{ flex: "1 1 200px" }}>
          <h3 style={{ color: "var(--primary-color)" }}>SkillMate</h3>
          <p style={{ maxWidth: "280px", color: "var(--muted-text)" }}>
            The platform to find the right skills and build project teams with ease.
          </p>
        </div>
        <div>
          <h4>Links</h4>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li><a href="/about">About</a></li>
            <li><a href="/">Features</a></li>
            <li><a href="/privacy">Privacy</a></li>
            <li><a href="/terms">Terms</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4>Follow Us</h4>
          <div style={{ display: "flex", gap: "0.8rem", marginTop: "0.5rem" }}>
            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
            <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>
      <hr style={{ margin: "1rem 0", borderColor: "var(--shadow)" }} />
      <p style={{ textAlign: "center", color: "var(--muted-text)", fontSize: "0.9rem" }}>
        &copy; {new Date().getFullYear()} SkillMate. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;

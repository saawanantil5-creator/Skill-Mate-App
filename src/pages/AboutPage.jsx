import React from "react";
import "../styles/pages.css";

const AboutPage = () => {
  return (
    <div className="container">
      <div className="page-header">
        <h1>About SkillMate</h1>
        <p>Building connections, one skill at a time</p>
      </div>

      <div className="content-section">
        <h2>Our Mission</h2>
        <p>
          SkillMate is on a mission to connect talented students and help them find the perfect teammates for their projects and career growth. We believe that collaboration is key to success, and every student deserves the opportunity to work with skilled peers.
        </p>
      </div>

      <div className="content-section">
        <h2>Why SkillMate?</h2>
        <div className="feature-grid">
          <div className="feature-item">
            <h3>Easy Discovery</h3>
            <p>Find students with the skills you need in just a few clicks.</p>
          </div>
          <div className="feature-item">
            <h3>Smart Matching</h3>
            <p>Our algorithm matches you with teammates based on your skills and interests.</p>
          </div>
          <div className="feature-item">
            <h3>Project Collaboration</h3>
            <p>Discover ongoing projects and join teams working on innovative solutions.</p>
          </div>
          <div className="feature-item">
            <h3>Skill Development</h3>
            <p>Learn from your peers and grow your skills through collaboration.</p>
          </div>
        </div>
      </div>

      <div className="content-section">
        <h2>Our Values</h2>
        <ul className="values-list">
          <li><strong>Collaboration:</strong> We believe in the power of teamwork.</li>
          <li><strong>Growth:</strong> We're committed to helping students grow their skills.</li>
          <li><strong>Innovation:</strong> We foster creative solutions and fresh ideas.</li>
          <li><strong>Community:</strong> We build a supportive community of learners.</li>
          <li><strong>Transparency:</strong> We operate with honesty and integrity.</li>
        </ul>
      </div>

      <div className="content-section">
        <h2>Join Us Today</h2>
        <p>
          Be part of a thriving community of students and learners. Find your SkillMate and build amazing projects together!
        </p>
      </div>
    </div>
  );
};

export default AboutPage;

import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Users, Rocket, Lightbulb, MessageSquare, Search, Sparkles, Star } from "lucide-react";
import "../styles/landing.css";

const LandingPage = () => {
  const features = [
    {
      icon: <Search size={22} />,
      title: "Smart skill matching",
      description: "Discover students with the exact skills you need for your course, project, or startup idea.",
    },
    {
      icon: <Users size={22} />,
      title: "Build stronger teams",
      description: "Find teammates who complement your strengths and help you move faster from idea to execution.",
    },
    {
      icon: <Rocket size={22} />,
      title: "Launch project ideas",
      description: "Turn classroom concepts into real-world projects with the right collaborators by your side.",
    },
    {
      icon: <MessageSquare size={22} />,
      title: "Collaborate easily",
      description: "Connect, chat, and coordinate with teammates in one place without friction.",
    },
  ];

  const stats = [
    { value: "10K+", label: "students" },
    { value: "5K+", label: "projects" },
    { value: "50+", label: "skills" },
    { value: "95%", label: "match success" },
  ];

  const steps = [
    { number: "1", title: "Create your profile", text: "Add your skills, interests, experience, and project goals." },
    { number: "2", title: "Explore talent", text: "Search by skill, course, location, or project needs." },
    { number: "3", title: "Connect quickly", text: "Reach out, invite, and start building momentum with new teammates." },
    { number: "4", title: "Launch together", text: "Turn ideas into collaborative builds, hackathons, and portfolios." },
  ];

  const stories = [
    {
      name: "Pranav",
      role: "BCA student",
      quote: "I found a React and backend partner in a day and launched our project before the deadline.",
    },
    {
      name: "Simran",
      role: "MCA student",
      quote: "SkillMate made it easy to discover people with the right mix of design and technical skills.",
    },
    {
      name: "Aman",
      role: "Final-year developer",
      quote: "The matching feature helped me connect with contributors who actually fit the project goals.",
    },
  ];

  return (
    <main className="landing-page">
      <section className="landing-hero">
        <div className="container">
          <div className="hero-copy">
            <div className="hero-badge">
              <Sparkles size={16} />
              Built for students who build together
            </div>
            <h1>
              Find your next <span>SkillMate</span>
            </h1>
            <p className="hero-subtitle">
              SkillMate helps students discover teammates, projects, and opportunities based on real skills, interests, and goals.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="button-link">
                <button className="primary">Get started</button>
              </Link>
              <Link to="/team-finder" className="button-link">
                <button className="secondary">Find teammates</button>
              </Link>
            </div>
            <div className="hero-trust">
              <span><strong>12k+</strong> active members</span>
              <span><strong>350+</strong> student projects</span>
              <span><strong>4.9/5</strong> satisfaction</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card">
              <div className="dashboard-panel">
                <div className="panel-header">
                  <strong>Team Match</strong>
                  <span className="green-pill">Available now</span>
                </div>

                <div className="match-grid">
                  <div className="match-card">
                    <div className="match-top">
                      <div className="avatar">P</div>
                      <span className="purple-pill">94%</span>
                    </div>
                    <strong>Pranav</strong>
                    <p>React • UI</p>
                    <div className="match-skills">
                      <span className="tag">React</span>
                      <span className="tag">CSS</span>
                    </div>
                  </div>

                  <div className="match-card">
                    <div className="match-top">
                      <div className="avatar">S</div>
                      <span className="purple-pill">91%</span>
                    </div>
                    <strong>Simran</strong>
                    <p>Node • Full Stack</p>
                    <div className="match-skills">
                      <span className="tag">Node</span>
                      <span className="tag">Mongo</span>
                    </div>
                  </div>
                </div>

                <div className="panel-header" style={{marginTop: '1rem'}}>
                  <strong>Project spaces</strong>
                  <span className="gray-pill">8 live</span>
                </div>
              </div>

              <div className="floating-card">
                <strong>+32</strong>
                <span>new matches this week</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Why students use SkillMate</h2>
            <p>Built to make collaboration easier, faster, and more meaningful across every project stage.</p>
          </div>

          <div className="stats-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <strong>{stat.value}</strong>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Everything you need to build smarter</h2>
            <p>From discovering people to launching full projects, SkillMate brings the workflow together.</p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <div key={feature.title} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>How it works</h2>
            <p>Start with your profile, then move from match to momentum in four simple steps.</p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => (
              <div key={step.number} className="step-card">
                <div className="step-number">{step.number}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container skill-cloud">
          <div className="cloud-card">
            <div className="section-header" style={{marginBottom: '1rem', textAlign: 'left'}}>
              <h2>Skills that move ideas forward</h2>
            </div>
            <div className="skill-list">
              {['React', 'Node.js', 'UI/UX', 'Python', 'Java', 'Flutter', 'MongoDB', 'Figma', 'SQL', 'AWS', 'Django', 'TypeScript'].map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>

          <div className="cloud-card">
            <div className="section-header" style={{marginBottom: '1rem', textAlign: 'left'}}>
              <h2>Student testimonials</h2>
            </div>
            <div className="story-grid" style={{gridTemplateColumns: '1fr'}}>
              {stories.map((story) => (
                <div key={story.name} className="story-card">
                  <div className="story-header">
                    <div className="story-avatar">{story.name[0]}</div>
                    <div className="story-meta">
                      <strong>{story.name}</strong>
                      <span>{story.role}</span>
                    </div>
                  </div>
                  <div className="story-stars">★★★★★</div>
                  <p>{story.quote}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div>
              <h3>Ready to find your perfect team?</h3>
              <p>Join hundreds of students building projects, portfolios, and ideas together.</p>
            </div>
            <Link to="/register" className="button-link">
              <button className="primary">
                Join now <ArrowRight size={18} />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default LandingPage;

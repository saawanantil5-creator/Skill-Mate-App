import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getProjects } from "../services/api";
import "../styles/projects.css";

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <div className="container">
      <div className="page-header">
        <h1>Explore Projects</h1>
        <p>Discover and join exciting projects</p>
        <Link to="/projects/create" className="btn btn-primary" style={{ marginTop: "1rem" }}>
          Create Project
        </Link>
      </div>

      {loading ? (
        <p>Loading projects...</p>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="project-card"
            >
              <h3>{project.title}</h3>
              <p className="description">{project.description}</p>
              <div className="project-meta">
                <span className="status">{project.status}</span>
                <span className="difficulty">{project.difficulty}</span>
              </div>
              <div className="technologies">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-badge">{tech}</span>
                ))}
              </div>
              <p className="team-info">
                {project.currentTeamSize}/{project.teamSize} members
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;

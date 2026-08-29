import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProjectById } from "../services/api";
import "../styles/projects.css";

const ProjectDetailsPage = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const data = await getProjectById(id);
        setProject(data);
      } catch (error) {
        console.error("Error fetching project:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (!project) return <div className="container"><p>Project not found</p></div>;

  return (
    <div className="container">
      <div className="project-detail">
        <h1>{project.title}</h1>
        <div className="project-detail-meta">
          <span>Status: {project.status}</span>
          <span>Difficulty: {project.difficulty}</span>
          <span>Team Size: {project.currentTeamSize}/{project.teamSize}</span>
          <span>Deadline: {project.deadline}</span>
        </div>

        <div className="project-detail-description">
          <h3>About</h3>
          <p>{project.description}</p>
        </div>

        <div className="project-detail-section">
          <h3>Technologies</h3>
          <div className="technologies">
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-badge">{tech}</span>
            ))}
          </div>
        </div>

        <div className="project-detail-section">
          <h3>Required Skills</h3>
          <div className="technologies">
            {project.requiredSkills.map((skill) => (
              <span key={skill} className="tech-badge">{skill}</span>
            ))}
          </div>
        </div>

        <div className="project-detail-section">
          <h3>Team Members</h3>
          <p>{project.teamMembers.join(", ")}</p>
        </div>

        <div className="project-detail-section">
          <button className="form-button primary">Request to Join</button>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsPage;

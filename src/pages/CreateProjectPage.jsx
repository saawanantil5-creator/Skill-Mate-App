import React, { useState } from "react";
import Input from "../components/Input";
import { skills } from "../data/skills";
import "../styles/form.css";

const CreateProjectPage = () => {
  const [formData, setFormData] = useState({
    projectName: "",
    description: "",
    category: "",
    technologies: [],
    requiredSkills: [],
    teamSize: 3,
    deadline: "",
    status: "Planning",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      if (checked) {
        setFormData(prev => ({ ...prev, [name]: [...prev[name], value] }));
      } else {
        setFormData(prev => ({ ...prev, [name]: prev[name].filter(item => item !== value) }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Project created:", formData);
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Create Project</h1>
        <p>Start a new project and find teammates</p>
      </div>

      <form onSubmit={handleSubmit} className="profile-form">
        <Input
          label="Project Name"
          type="text"
          name="projectName"
          value={formData.projectName}
          onChange={handleChange}
          placeholder="Project name"
          required
        />

        <div className="input-group">
          <label className="input-label">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your project..."
            className="input-field"
            rows="5"
            required
          />
        </div>

        <div className="form-row">
          <Input
            label="Category"
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="e.g., Web Development"
          />
          <Input
            label="Team Size"
            type="number"
            name="teamSize"
            value={formData.teamSize}
            onChange={handleChange}
            placeholder="2-10"
          />
        </div>

        <Input
          label="Deadline"
          type="date"
          name="deadline"
          value={formData.deadline}
          onChange={handleChange}
          required
        />

        <button type="submit" className="form-button primary" style={{ marginTop: "1.5rem" }}>
          Create Project
        </button>
      </form>
    </div>
  );
};

export default CreateProjectPage;

import React, { useState } from "react";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { skills as allSkills } from "../data/skills";
import { useNavigate } from "react-router-dom";

const EditProfilePage = () => {
  // Dummy current user data
  const userData = {
    fullName: "You",
    username: "current_user",
    email: "you@example.com",
    phone: "",
    course: "BCA",
    college: "Panjab University",
    location: "Ludhiana",
    bio: "",
    skills: ["React", "JavaScript"],
    github: "",
    linkedin: "",
  };

  const [formData, setFormData] = useState(userData);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = "Full name is required";
    if (!formData.username.trim()) errs.username = "Username is required";
    if (!formData.email) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = "Email format invalid";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "skills") {
      if (checked) {
        setFormData((prev) => ({ ...prev, skills: [...prev.skills, value] }));
      } else {
        setFormData((prev) => ({
          ...prev,
          skills: prev.skills.filter((s) => s !== value),
        }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleCancel = () => {
    navigate("/profile");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSaving(true);
      // Simulate save
      setTimeout(() => {
        setSaving(false);
        navigate("/profile");
      }, 1500);
    }
  };

  return (
    <main className="container" style={{ maxWidth: "600px", paddingTop: "2rem" }}>
      <h1>Edit Profile</h1>
      <form onSubmit={handleSubmit} noValidate>
        <Input
          label="Full Name"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          error={errors.fullName}
        />
        <Input
          label="Username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          error={errors.username}
        />
        <Input
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Input
          label="Phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />
        <Input
          label="Course"
          name="course"
          value={formData.course}
          onChange={handleChange}
        />
        <Input
          label="College"
          name="college"
          value={formData.college}
          onChange={handleChange}
        />
        <Input
          label="Location"
          name="location"
          value={formData.location}
          onChange={handleChange}
        />
        <Input
          label="Bio"
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          type="textarea"
          placeholder="Tell something about yourself"
          style={{ minHeight: "80px" }}
        />

        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", marginBottom: "0.3rem" }}>
            Skills
          </label>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
              padding: "0.5rem",
              backgroundColor: "var(--card-background)",
              borderRadius: "var(--border-radius)",
              border: errors.skills ? "1px solid red" : "1px solid #cbd5e0",
              maxHeight: "120px",
              overflowY: "auto",
            }}
          >
            {allSkills.map((skill) => (
              <label key={skill} style={{ userSelect: "none" }}>
                <input
                  type="checkbox"
                  name="skills"
                  value={skill}
                  checked={formData.skills.includes(skill)}
                  onChange={handleChange}
                  style={{ marginRight: "0.3rem" }}
                />
                {skill}
              </label>
            ))}
          </div>
          {errors.skills && (
            <small style={{ color: "red", marginTop: "0.3rem", display: "block" }}>
              {errors.skills}
            </small>
          )}
        </div>

        <Input
          label="GitHub"
          name="github"
          value={formData.github}
          onChange={handleChange}
          placeholder="GitHub profile URL"
        />
        <Input
          label="LinkedIn"
          name="linkedin"
          value={formData.linkedin}
          onChange={handleChange}
          placeholder="LinkedIn profile URL"
        />

        <div style={{ display: "flex", gap: "1rem" }}>
          <Button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </Button>
          <Button type="button" variant="secondary" onClick={handleCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </main>
  );
};

export default EditProfilePage;

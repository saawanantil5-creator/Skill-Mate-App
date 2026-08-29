import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { skills as allSkills } from "../data/skills";
import { registerUser } from "../services/api";

const RegisterPage = () => {
  const initialState = {
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    course: "",
    college: "",
    location: "",
    skills: [],
  };

  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = "Full name is required";
    if (!formData.username.trim()) errs.username = "Username is required";
    if (!formData.email) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = "Email format is invalid";
    if (!formData.password) errs.password = "Password is required";
    else if (formData.password.length < 6) errs.password = "Password must be at least 6 characters";
    if (formData.password !== formData.confirmPassword) errs.confirmPassword = "Passwords do not match";
    if (!formData.course.trim()) errs.course = "Course is required";
    if (!formData.college.trim()) errs.college = "College is required";
    if (!formData.location.trim()) errs.location = "Location is required";
    if (formData.skills.length === 0) errs.skills = "Select at least one skill";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "skills") {
      if (checked) {
        setFormData((prev) => ({ ...prev, skills: [...prev.skills, value] }));
      } else {
        setFormData((prev) => ({ ...prev, skills: prev.skills.filter((s) => s !== value) }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setLoading(true);
      setFormError("");
      registerUser(formData)
        .then(() => {
          setLoading(false);
          navigate("/login");
        })
        .catch((err) => {
          setLoading(false);
          setFormError(err.message || "Registration failed");
        });
    }
  };

  return (
    <main className="container" style={{ maxWidth: "480px", marginTop: "3rem" }}>
      <h2 style={{ textAlign: "center" }}>Create a SkillMate Account</h2>
      <form onSubmit={handleSubmit} noValidate>
        <Input
          label="Full Name"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          error={errors.fullName}
          placeholder="Your full name"
        />
        <Input
          label="Username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          error={errors.username}
          placeholder="Your username"
        />
        <Input
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="your.email@example.com"
        />
        <Input
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="Enter a password"
        />
        <Input
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          placeholder="Confirm your password"
        />
        <Input
          label="Course"
          name="course"
          value={formData.course}
          onChange={handleChange}
          error={errors.course}
          placeholder="Your course"
        />
        <Input
          label="College"
          name="college"
          value={formData.college}
          onChange={handleChange}
          error={errors.college}
          placeholder="Your college"
        />
        <Input
          label="Location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          error={errors.location}
          placeholder="Your location"
        />

        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", marginBottom: "0.3rem" }}>
            Select Your Skills
          </label>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
              maxHeight: "120px",
              overflowY: "auto",
              padding: "0.5rem",
              backgroundColor: "var(--card-background)",
              borderRadius: "var(--border-radius)",
              border: errors.skills ? "1px solid red" : "1px solid #cbd5e0",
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

        {formError && (
          <p style={{ color: "red", marginBottom: "1rem", textAlign: "center" }}>
            {formError}
          </p>
        )}

        <Button type="submit" disabled={loading}>
          {loading ? "Creating Account..." : "Create Account"}
        </Button>
      </form>

      <p style={{ textAlign: "center", marginTop: "1rem" }}>
        Already have an account?{" "}
        <Link to="/login" style={{ color: "var(--primary-color)" }}>
          Login
        </Link>
      </p>
    </main>
  );
};

export default RegisterPage;

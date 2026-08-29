import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import Input from "../components/Input";
import { loginUser } from "../services/api";

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: "", password: "", remember: false });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    if (!formData.email) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = "Email is invalid";
    if (!formData.password) errs.password = "Password is required";
    else if (formData.password.length < 6) errs.password = "Password must be at least 6 characters";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setLoading(true);
      setFormError("");
      loginUser(formData.email, formData.password)
        .then(() => {
          setLoading(false);
          navigate("/dashboard");
        })
        .catch((err) => {
          setLoading(false);
          setFormError(err.message);
        });
    }
  };

  return (
    <main className="container" style={{ maxWidth: "400px", marginTop: "4rem" }}>
      <h2 style={{ textAlign: "center" }}>Login to SkillMate</h2>
      <form onSubmit={handleSubmit} noValidate>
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
          placeholder="Enter your password"
        />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <label style={{ fontSize: "0.9rem" }}>
            <input
              type="checkbox"
              name="remember"
              checked={formData.remember}
              onChange={handleChange}
              style={{ marginRight: "0.3rem" }}
            />
            Remember me
          </label>
          <Link to="/forgot-password" style={{ fontSize: "0.9rem", color: "var(--primary-color)" }}>
            Forgot password?
          </Link>
        </div>
        {formError && (
          <p style={{ color: "red", marginBottom: "1rem", textAlign: "center" }}>
            {formError}
          </p>
        )}
        <Button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </Button>
      </form>

      <p style={{ textAlign: "center", marginTop: "1rem" }}>
        Don't have an account?{" "}
        <Link to="/register" style={{ color: "var(--primary-color)" }}>
          Create one
        </Link>
      </p>
    </main>
  );
};

export default LoginPage;

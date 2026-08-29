import React, { useState } from "react";
import Input from "../components/Input";
import "../styles/pages.css";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.subject && formData.message) {
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Send us a message!</p>
      </div>

      {submitted && (
        <div className="form-success">Thank you for your message. We'll get back to you soon!</div>
      )}

      <div className="contact-form-container">
        <form onSubmit={handleSubmit} className="form-container">
          <Input
            label="Your Name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            required
          />

          <Input
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            required
          />

          <Input
            label="Subject"
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="How can we help?"
            required
          />

          <div className="input-group">
            <label className="input-label">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your message..."
              className="input-field"
              rows="6"
              required
            />
          </div>

          <button type="submit" className="form-button primary">
            Send Message
          </button>
        </form>

        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p><strong>Email:</strong> support@skillmate.com</p>
          <p><strong>Phone:</strong> +1 (555) 123-4567</p>
          <p><strong>Address:</strong> 123 Tech Street, San Francisco, CA 94105</p>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

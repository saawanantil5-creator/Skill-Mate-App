import React from "react";

const SkillBadge = ({ skill }) => (
  <span
    style={{
      display: "inline-block",
      backgroundColor: "var(--primary-color)",
      color: "white",
      padding: "0.25rem 0.6rem",
      borderRadius: "0.6rem",
      fontSize: "0.75rem",
      fontWeight: "600",
      margin: "0 0.3rem 0.3rem 0",
      userSelect: "none",
    }}
  >
    {skill}
  </span>
);

export default SkillBadge;

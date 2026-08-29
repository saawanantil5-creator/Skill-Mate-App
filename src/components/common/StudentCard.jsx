import React from "react";
import { Link } from "react-router-dom";
import SkillBadge from "./SkillBadge";

const StudentCard = ({ student }) => {
  const {
    id,
    name,
    course,
    college,
    location,
    skills,
    bio,
    profilePicture,
    experienceLevel,
    username,
  } = student;

  // Dummy match percentage - can be enhanced
  const matchPercentage = Math.floor(Math.random() * 30) + 70;

  return (
    <div className="card" style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <img
        src={profilePicture}
        alt={`${name}'s avatar`}
        style={{
          width: "72px",
          height: "72px",
          borderRadius: "50%",
          objectFit: "cover",
          boxShadow: "0 2px 6px var(--shadow)",
        }}
      />
      <div style={{ flex: 1 }}>
        <h3 style={{ margin: "0 0 0.2rem 0", fontSize: "1.1rem" }}>{name}</h3>
        <p style={{ margin: 0, color: "var(--muted-text)", fontSize: "0.85rem" }}>
          {course} - {college}
        </p>
        <p style={{ margin: "0.3rem 0", color: "var(--muted-text)", fontSize: "0.8rem" }}>
          {location} | {experienceLevel}
        </p>
        <div style={{ marginBottom: "0.3rem", lineHeight: "1.3" }}>
          {skills.slice(0, 4).map((skill) => (
            <SkillBadge key={skill} skill={skill} />
          ))}
        </div>
        <p style={{ fontSize: "0.85rem", color: "var(--text-color)", marginBottom: "0.4rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {bio}
        </p>
        <div>
          <Link to={`/students/${id}`}>
            <button
              className="secondary"
              style={{ marginRight: "0.7rem", fontSize: "0.85rem" }}
            >
              View Profile
            </button>
          </Link>
          <button className="primary" style={{ fontSize: "0.85rem" }}>
            Connect
          </button>
        </div>
      </div>
      <div style={{ minWidth: "70px", textAlign: "center" }}>
        <strong>{matchPercentage}%</strong>
        <p style={{ fontSize: "0.75rem", color: "var(--primary-color)" }}>Match</p>
      </div>
    </div>
  );
};

export default StudentCard;

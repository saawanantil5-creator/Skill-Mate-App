import React from "react";
import SkillBadge from "./SkillBadge";

const ProfileHeader = ({ profile }) => {
  const {
    profilePicture,
    name,
    username,
    course,
    college,
    location,
    bio,
    skills = [],
  } = profile;

  return (
    <div
      className="card"
      style={{
        display: "flex",
        gap: "1.5rem",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <img
        src={profilePicture}
        alt={`${name}'s avatar`}
        style={{
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          objectFit: "cover",
          boxShadow: "0 2px 10px var(--shadow)",
        }}
      />
      <div style={{ flex: "1 1 auto", minWidth: "250px" }}>
        <h2 style={{ margin: "0 0 0.3rem 0" }}>{name}</h2>
        <p style={{ color: "var(--muted-text)", margin: "0 0 0.3rem 0" }}>
          @{username}
        </p>
        <p style={{ margin: "0 0 0.3rem 0", fontWeight: "600" }}>
          {course} @ {college}
        </p>
        <p style={{ margin: "0 0 0.3rem 0", color: "var(--text-color)" }}>{bio}</p>
        <p style={{ margin: "0 0 0.5rem 0", fontWeight: "600" }}>Location: {location}</p>
        <div>
          {skills.map((skill) => (
            <SkillBadge key={skill} skill={skill} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;

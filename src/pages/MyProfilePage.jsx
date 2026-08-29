import React, { useEffect, useState } from "react";
import ProfileHeader from "../components/common/ProfileHeader";
import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button";

// Temporary current user dummy data for demo
const currentUser = {
  id: "0",
  name: "You",
  username: "current_user",
  profilePicture: "https://randomuser.me/api/portraits/men/99.jpg",
  course: "BCA",
  college: "Panjab University",
  location: "Ludhiana",
  bio: "This is your profile. Edit to add details.",
  skills: ["React", "JavaScript", "CSS"],
  projects: 5,
  connections: 15,
  profileCompletion: 80,
};

const MyProfilePage = () => {
  const navigate = useNavigate();

  return (
    <main className="container" style={{ paddingTop: "2rem", paddingBottom: "3rem" }}>
      <h1>My Profile</h1>

      <ProfileHeader profile={currentUser} />

      <section
        style={{
          marginTop: "1.5rem",
          display: "flex",
          gap: "1.5rem",
          flexWrap: "wrap",
          maxWidth: "600px",
        }}
      >
        <div className="card" style={{ flex: "1 1 30%" }}>
          <h4>Projects</h4>
          <p style={{ fontSize: "1.2rem", margin: 0 }}>{currentUser.projects}</p>
        </div>
        <div className="card" style={{ flex: "1 1 30%" }}>
          <h4>Connections</h4>
          <p style={{ fontSize: "1.2rem", margin: 0 }}>{currentUser.connections}</p>
        </div>
        <div className="card" style={{ flex: "1 1 30%" }}>
          <h4>Profile Completion</h4>
          <p style={{ fontSize: "1.2rem", margin: 0 }}>{currentUser.profileCompletion}%</p>
        </div>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <Button onClick={() => navigate("/profile/edit")}>Edit Profile</Button>
      </section>
    </main>
  );
};

export default MyProfilePage;

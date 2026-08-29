import React from "react";
import StatsCard from "../components/common/StatsCard";
import { User, Users, Folder, Tag } from "lucide-react";

const DashboardPage = () => {
  // Dummy stats for now
  const stats = [
    {
      title: "Profile Completion",
      value: "85%",
      icon: <User />,
    },
    {
      title: "Connections",
      value: "120",
      icon: <Users />,
    },
    {
      title: "Projects",
      value: "8",
      icon: <Folder />,
    },
    {
      title: "Skills",
      value: "12",
      icon: <Tag />,
    },
  ];

  // Dummy recommended teammates and projects could come here (placeholders)

  return (
    <main className="container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
      <h1>Welcome back, Student!</h1>

      {/* Stats Cards */}
      <section
        style={{
          marginTop: "1.5rem",
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        {stats.map(({ title, value, icon }) => (
          <StatsCard key={title} title={title} value={value} icon={icon} />
        ))}
      </section>

      {/* Recommended Teammates Section */}
      <section style={{ marginTop: "3rem" }}>
        <h2>Recommended Teammates</h2>
        <p style={{ color: "var(--muted-text)" }}>
          Connect with students that match your skills and interests.
        </p>
        {/* TODO: student cards once FindStudents page is ready */}
      </section>

      {/* Recommended Projects Section */}
      <section style={{ marginTop: "3rem" }}>
        <h2>Recommended Projects</h2>
        <p style={{ color: "var(--muted-text)" }}>
          Projects suggested based on your skills.
        </p>
        {/* TODO: project cards later */}
      </section>

      {/* Recent Activity */}
      <section style={{ marginTop: "3rem" }}>
        <h2>Recent Activity</h2>
        <p style={{ color: "var(--muted-text)" }}>
          No recent activity to display.
        </p>
      </section>
    </main>
  );
};

export default DashboardPage;

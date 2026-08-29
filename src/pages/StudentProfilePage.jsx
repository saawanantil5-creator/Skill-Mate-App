import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProfileHeader from "../components/common/ProfileHeader";
import { getStudentById } from "../services/api";
import { useNavigate } from "react-router-dom";

const StudentProfilePage = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getStudentById(id)
      .then((data) => {
        setStudent(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Student profile not found.");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="container" style={{ paddingTop: "2rem" }}>Loading profile...</p>;

  if (error)
    return (
      <main className="container" style={{ paddingTop: "2rem" }}>
        <p style={{ color: "red" }}>{error}</p>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </main>
    );

  return (
    <main className="container" style={{ paddingTop: "2rem", paddingBottom: "3rem" }}>
      <ProfileHeader profile={student} />

      {/* Additional Sections: Projects, Experience, Social Links - placeholder */}
      <section style={{ marginTop: "2rem" }}>
        <h3>Projects</h3>
        <p>Projects data not implemented yet.</p>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h3>Experience</h3>
        <p>Experience details coming soon.</p>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h3>Social Links</h3>
        <p>GitHub, LinkedIn links will be shown here.</p>
      </section>

      <div style={{ marginTop: "2rem" }}>
        <button style={{ marginRight: "1rem" }} className="primary">
          Connect
        </button>
        <button className="secondary">Message</button>
      </div>
    </main>
  );
};

export default StudentProfilePage;

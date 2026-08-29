import React, { useEffect, useState } from "react";
import StudentCard from "../components/common/StudentCard";
import { getStudents } from "../services/api";
import { skills as allSkills } from "../data/skills";

const FindStudentsPage = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    skill: "",
    course: "",
    college: "",
    location: "",
    experienceLevel: "",
  });

  useEffect(() => {
    getStudents().then(setStudents);
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const filteredStudents = students.filter((student) => {
    if (
      searchTerm &&
      !(
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.skills.some((skill) =>
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    ) {
      return false;
    }
    if (filters.skill && !student.skills.includes(filters.skill)) return false;
    if (filters.course && student.course !== filters.course) return false;
    if (filters.college && student.college !== filters.college) return false;
    if (filters.location && student.location !== filters.location) return false;
    if (
      filters.experienceLevel &&
      student.experienceLevel !== filters.experienceLevel
    )
      return false;
    return true;
  });

  // Unique courses and colleges for filter dropdowns
  const courses = [...new Set(students.map((s) => s.course))];
  const colleges = [...new Set(students.map((s) => s.college))];
  const locations = [...new Set(students.map((s) => s.location))];
  const experienceLevels = [...new Set(students.map((s) => s.experienceLevel))];

  return (
    <main className="container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
      <h1>Find Students</h1>

      {/* Search Bar */}
      <input
        type="search"
        placeholder="Search students by name or skill..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          width: "100%",
          padding: "0.7rem 1rem",
          margin: "1rem 0",
          borderRadius: "var(--border-radius)",
          border: "1px solid #cbd5e0",
          fontSize: "1rem",
        }}
      />

      {/* Filters */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          marginBottom: "1.5rem",
        }}
      >
        <select
          name="skill"
          value={filters.skill}
          onChange={handleFilterChange}
          style={{ padding: "0.5rem 1rem", borderRadius: "var(--border-radius)" }}
        >
          <option value="">Filter by Skill</option>
          {allSkills.map((skill) => (
            <option key={skill} value={skill}>
              {skill}
            </option>
          ))}
        </select>

        <select
          name="course"
          value={filters.course}
          onChange={handleFilterChange}
          style={{ padding: "0.5rem 1rem", borderRadius: "var(--border-radius)" }}
        >
          <option value="">Filter by Course</option>
          {courses.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>

        <select
          name="college"
          value={filters.college}
          onChange={handleFilterChange}
          style={{ padding: "0.5rem 1rem", borderRadius: "var(--border-radius)" }}
        >
          <option value="">Filter by College</option>
          {colleges.map((college) => (
            <option key={college} value={college}>
              {college}
            </option>
          ))}
        </select>

        <select
          name="location"
          value={filters.location}
          onChange={handleFilterChange}
          style={{ padding: "0.5rem 1rem", borderRadius: "var(--border-radius)" }}
        >
          <option value="">Filter by Location</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        <select
          name="experienceLevel"
          value={filters.experienceLevel}
          onChange={handleFilterChange}
          style={{ padding: "0.5rem 1rem", borderRadius: "var(--border-radius)" }}
        >
          <option value="">Filter by Experience</option>
          {experienceLevels.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </div>

      {/* Student Cards List */}
      {filteredStudents.length === 0 ? (
        <p>No students found matching the criteria.</p>
      ) : (
        <div style={{ display: "grid", gap: "1rem" }}>
          {filteredStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      )}
    </main>
  );
};

export default FindStudentsPage;

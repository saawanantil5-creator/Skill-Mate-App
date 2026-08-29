import React, { useState, useEffect } from "react";
import { findTeammates } from "../services/api";
import { skills } from "../data/skills";
import "../styles/team-finder.css";

const TeamFinderPage = () => {
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  const handleSkillToggle = (skill) => {
    setSelectedSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const handleSearch = async () => {
    if (selectedSkills.length > 0) {
      try {
        const teammates = await findTeammates(selectedSkills);
        setResults(teammates);
        setSearched(true);
      } catch (error) {
        console.error("Error finding teammates:", error);
      }
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Team Finder</h1>
        <p>Find the perfect teammates for your next project</p>
      </div>

      <div className="team-finder-section">
        <h2>I need teammates with...</h2>
        
        <div className="skills-selection">
          {skills.map(skill => (
            <button
              key={skill}
              className={`skill-btn ${selectedSkills.includes(skill) ? 'active' : ''}`}
              onClick={() => handleSkillToggle(skill)}
            >
              {skill}
            </button>
          ))}
        </div>

        <button className="form-button primary" onClick={handleSearch}>
          Find Teammates
        </button>
      </div>

      {searched && (
        <div className="results-section">
          {results.length > 0 ? (
            <>
              <h2>Matching Teammates ({results.length})</h2>
              <div className="teammates-grid">
                {results.map(teammate => (
                  <div key={teammate.id} className="teammate-card">
                    <img src={teammate.profilePicture} alt={teammate.name} />
                    <h3>{teammate.name}</h3>
                    <p className="match-score">{teammate.matchPercentage}% Skill Match</p>
                    <p className="status">Available for projects</p>
                    <button className="btn btn-primary">Connect</button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="no-results">No teammates found with selected skills</p>
          )}
        </div>
      )}
    </div>
  );
};

export default TeamFinderPage;

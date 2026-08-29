import React, { useState, useEffect } from "react";
import { getConnections, getConnectionRequests } from "../services/api";
import "../styles/connections.css";

const ConnectionsPage = () => {
  const [connections, setConnections] = useState([]);
  const [requests, setRequests] = useState([]);
  const [tab, setTab] = useState("connections");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [connData, reqData] = await Promise.all([
        getConnections(),
        getConnectionRequests(),
      ]);
      setConnections(connData);
      setRequests(reqData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>My Connections</h1>
        <p>Manage your student network</p>
      </div>

      <div className="tab-navigation">
        <button
          className={`tab-btn ${tab === "connections" ? "active" : ""}`}
          onClick={() => setTab("connections")}
        >
          Connections ({connections.length})
        </button>
        <button
          className={`tab-btn ${tab === "requests" ? "active" : ""}`}
          onClick={() => setTab("requests")}
        >
          Requests ({requests.length})
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : tab === "connections" ? (
        <div className="connections-grid">
          {connections.map(conn => (
            <div key={conn.id} className="connection-card">
              <img src={conn.profilePicture} alt={conn.name} className="connection-avatar" />
              <h3>{conn.name}</h3>
              <p className="connection-meta">{conn.course} • {conn.college}</p>
              <div className="skills-compact">
                {conn.skills.slice(0, 2).map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
              <div className="connection-actions">
                <button className="btn btn-secondary">Message</button>
                <button className="btn btn-danger">Remove</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="requests-section">
          {requests.map(req => (
            <div key={req.id} className="request-card">
              <img src={req.profilePicture} alt={req.name} />
              <div className="request-info">
                <h3>{req.name}</h3>
                <p>{req.message}</p>
              </div>
              <div className="request-actions">
                <button className="btn btn-primary">Accept</button>
                <button className="btn btn-secondary">Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ConnectionsPage;

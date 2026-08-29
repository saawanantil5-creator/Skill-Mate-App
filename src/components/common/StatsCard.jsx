import React from "react";

const StatsCard = ({ title, value, icon }) => {
  return (
    <div
      className="card"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        padding: "1rem 1.2rem",
        minWidth: "180px",
        cursor: "default",
      }}
    >
      <div
        style={{
          backgroundColor: "var(--primary-color)",
          color: "white",
          borderRadius: "50%",
          padding: "0.7rem",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "1.2rem",
          userSelect: "none",
        }}
      >
        {icon}
      </div>
      <div>
        <h4 style={{ margin: 0 }}>{value}</h4>
        <p style={{ margin: 0, color: "var(--muted-text)", fontSize: "0.85rem" }}>
          {title}
        </p>
      </div>
    </div>
  );
};

export default StatsCard;

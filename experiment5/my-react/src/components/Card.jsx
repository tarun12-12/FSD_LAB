import React from "react";

const Card = ({ title, value }) => {
  return (
    <div style={{
      padding: "20px",
      borderRadius: "12px",
      background: "#4CAF50",
      color: "white",
      width: "200px",
      textAlign: "center"
    }}>
      <h3>{title}</h3>
      <h2>{value}</h2>
    </div>
  );
};

export default Card;
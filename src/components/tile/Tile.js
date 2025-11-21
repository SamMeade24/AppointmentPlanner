import React from "react";

export const Tile = ({ name, description }) => {
  return (
    <div className="tile-container">
      <p className="tile-title">{name}</p>
      {Object.entries(description).map(([key, val], index) => key !== 'name' && (
        <p key={index} className="tile">{val}</p>
      ))}
    </div>
  );
};

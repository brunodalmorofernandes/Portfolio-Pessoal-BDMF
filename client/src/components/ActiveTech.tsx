import React from "react";

interface ActiveTechProps {
  techKey: string;
  techDescription: string;
}

const ActiveTech: React.FC<ActiveTechProps> = ({ techKey, techDescription }) => {
  return (
    <div className="active-tech">
      <h2 className="active-tech-title">{techKey}</h2>
      <p className="active-tech-description">{techDescription}</p>
    </div>
  );
};

export default ActiveTech;

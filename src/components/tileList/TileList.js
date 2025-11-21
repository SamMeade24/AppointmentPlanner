import React from "react";
import { Tile } from "../tile/Tile";

export const TileList = ({ list }) => {
  return (
    <div>
      {list.map(item => (
        <Tile key={item.name + (item.email || item.date || '')} name={item.name} description={item} />
      ))}
    </div>
  );
};

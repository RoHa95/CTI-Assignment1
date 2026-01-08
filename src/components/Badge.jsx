import React from "react";

function Badge({ brand, model }) {
  return (
    <div className="flex items-center justify-between cursor-pointer hover:bg-indigo-200 border border-indigo-800 rounded m-2 p-2">
      <h1 className="font-bold text-indigo-700">
        brand : <span className="text-black">{brand}</span>
      </h1>
      <h1 className="font-bold text-indigo-700">
        model : <span className="text-green-500">{model}</span>
      </h1>
    </div>
  );
}

export default Badge;

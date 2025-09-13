import React from 'react';

const VegToggle = ({ vegFilter, setVegFilter, nonVegFilter, setNonVegFilter }) => {
  return (
    <div className="flex gap-4 justify-center mb-4">
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={vegFilter}
          onChange={(e) => setVegFilter(e.target.checked)}
          className="rounded border-gray-300 text-green-600 focus:ring-green-500"
        />
        <span className="text-sm font-medium text-gray-700">🟢 Veg</span>
      </label>
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={nonVegFilter}
          onChange={(e) => setNonVegFilter(e.target.checked)}
          className="rounded border-gray-300 text-red-600 focus:ring-red-500"
        />
        <span className="text-sm font-medium text-gray-700">🔴 Non-Veg</span>
      </label>
    </div>
  );
};

export default VegToggle;

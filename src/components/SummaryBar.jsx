import React, { useContext } from 'react';
import { SelectedContext } from '../context/SelectedContext';

const SummaryBar = () => {
  const { totalSelected } = useContext(SelectedContext);

  return (
    <div className="fixed bottom-4 left-4 right-4 max-w-6xl mx-auto bg-white p-4 shadow-lg rounded-lg flex justify-between items-center">
      <div className="text-gray-800 font-semibold">
        Total Selected: {totalSelected} {totalSelected === 1 ? 'dish' : 'dishes'}
      </div>
      <button
        className={`px-6 py-2 rounded-lg font-medium text-white transition-colors ${
          totalSelected === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
        }`}
        disabled={totalSelected === 0}
      >
        Continue
      </button>
    </div>
  );
};

export default SummaryBar;

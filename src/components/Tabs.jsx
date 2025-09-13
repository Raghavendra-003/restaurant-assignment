import React from 'react';

const Tabs = ({ categories, selectedCategory, setSelectedCategory, getSelectedCountByCategory }) => {
  return (
    <div className="flex flex-wrap gap-3 justify-center my-4">
      {categories.map((category) => {
        const Icon = category.icon;
        const selectedCount = getSelectedCountByCategory(category.id);
        return (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedCategory === category.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Icon className="w-4 h-4" />
            {category.name}
            {selectedCount > 0 && (
              <span className="bg-white text-blue-600 text-xs px-2 py-0.5 rounded-full font-semibold">
                {selectedCount}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;

import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { ingredientsById } from '../data/ingredients';

const IngredientDetail = ({ selectedDish, goBack }) => {
  const ingredientData = ingredientsById[selectedDish?.id] || {
    name: selectedDish?.name,
    description: selectedDish?.description,
    ingredients: [
      { name: 'Sample Ingredient 1', quantity: '100g' },
      { name: 'Sample Ingredient 2', quantity: '2 tbsp' },
      { name: 'Sample Ingredient 3', quantity: 'To taste' },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <button
            onClick={goBack}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-4"
          >
            <ArrowLeft className="w-5 h-5" /> Back to Menu
          </button>
          <h1 className="text-2xl font-bold text-gray-800">{ingredientData.name}</h1>
          <p className="text-gray-600 mt-2">{ingredientData.description}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Ingredients</h2>
          <div className="space-y-3">
            {ingredientData.ingredients.map((ingredient, idx) => (
              <div key={idx} className="flex justify-between items-center py-2 border-b last:border-b-0">
                <span className="text-gray-700">{ingredient.name}</span>
                <span className="text-gray-600 font-medium">{ingredient.quantity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IngredientDetail;

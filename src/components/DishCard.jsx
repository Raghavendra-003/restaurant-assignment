import React, { useContext } from 'react';
import { Plus, Minus, ChefHat } from 'lucide-react';
import { SelectedContext } from '../context/SelectedContext';

const DishCard = ({ dish, showIngredients }) => {
  const { selectedDishes, toggleDishSelection } = useContext(SelectedContext);
  const isSelected = selectedDishes[dish.id];

  return (
    <div className="bg-white rounded-lg shadow-md border overflow-hidden flex flex-col hover:shadow-lg transition-shadow">
      <div className="h-44 bg-gray-200 flex items-center justify-center">
        {dish.image ? (
          <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
        ) : (
          <ChefHat className="w-12 h-12 text-gray-400" />
        )}
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg text-gray-800">{dish.name}</h3>
          <span className={`px-2 py-1 rounded text-xs font-medium ${
            dish.type === 'VEG'
              ? 'bg-green-100 text-green-800 border border-green-300'
              : 'bg-red-100 text-red-800 border border-red-300'
          }`}>
            {dish.type === 'VEG' ? '🟢 VEG' : '🔴 NON-VEG'}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{dish.description}</p>

        <div className="mt-auto flex justify-between items-center gap-2">
          <button
            onClick={() => showIngredients(dish)}
            className="flex-1 bg-blue-50 text-blue-600 hover:bg-blue-100 font-medium text-sm py-2 rounded-lg transition-colors"
          >
            Ingredients
          </button>

          <button
            onClick={() => toggleDishSelection(dish.id)}
            className={`flex-1 flex items-center justify-center gap-2 text-sm font-medium py-2 rounded-lg transition-all ${
              isSelected
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-green-500 text-white hover:bg-green-600'
            }`}
          >
            {isSelected ? <><Minus className="w-4 h-4"/> Remove</> : <><Plus className="w-4 h-4"/> Add</>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DishCard;

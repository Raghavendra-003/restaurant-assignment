// App.jsx
import React, { useState } from 'react';
import { SelectedProvider } from './context/SelectedContext';
import DishList from './pages/DishList';
import IngredientDetail from './pages/IngredientDetail';
import SummaryBar from './components/SummaryBar';

function App() {
  const [currentView, setCurrentView] = useState('menu');
  const [selectedDishForIngredients, setSelectedDishForIngredients] = useState(null);

  const showIngredients = (dish) => {
    setSelectedDishForIngredients(dish);
    setCurrentView('ingredients');
  };

  const goBack = () => {
    setCurrentView('menu');
  };

  return (
    <SelectedProvider>
      {currentView === 'menu' && <DishList showIngredients={showIngredients} />}
      {currentView === 'ingredients' && (
        <IngredientDetail selectedDish={selectedDishForIngredients} goBack={goBack} />
      )}
      <SummaryBar />
    </SelectedProvider>
  );
}

export default App;

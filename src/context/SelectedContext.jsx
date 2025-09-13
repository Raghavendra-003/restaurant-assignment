import React, { createContext, useState, useMemo } from 'react';

export const SelectedContext = createContext();

export const SelectedProvider = ({ children }) => {
  const [selectedDishes, setSelectedDishes] = useState({});

  const toggleDishSelection = (dishId) => {
    setSelectedDishes(prev => ({
      ...prev,
      [dishId]: !prev[dishId],
    }));
  };

  const totalSelected = useMemo(
    () => Object.values(selectedDishes).filter(Boolean).length,
    [selectedDishes]
  );

  return (
    <SelectedContext.Provider value={{ selectedDishes, toggleDishSelection, totalSelected }}>
      {children}
    </SelectedContext.Provider>
  );
};

import React, { useState, useMemo } from 'react';
import DishCard from '../components/DishCard';
import SearchBar from '../components/SearchBar';
import VegToggle from '../components/VegToggle';
import Tabs from '../components/Tabs';
import { ChefHat, Cookie, Coffee, Utensils, ChefHat as ChefHatIcon } from 'lucide-react';
import mockDishData from '../data/dishes.json';
import { useContext } from 'react';
import { SelectedContext } from '../context/SelectedContext';



const DishList = ({ showIngredients }) => {
  const [selectedCategory, setSelectedCategory] = useState('STARTER');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegFilter, setVegFilter] = useState(false);
  const [nonVegFilter, setNonVegFilter] = useState(false);

  const { selectedDishes } = useContext(SelectedContext);

  const categories = [
    { id: 'STARTER', name: 'Starter', icon: Utensils },
    { id: 'MAIN COURSE', name: 'Main Course', icon: ChefHat },
    { id: 'DESSERT', name: 'Dessert', icon: Cookie },
    { id: 'SIDES', name: 'Sides', icon: Coffee }
  ];

  const filteredDishes = useMemo(() => {
    let dishes = mockDishData.filter(d => d.mealType === selectedCategory);
    if (searchQuery) dishes = dishes.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()));
    if (vegFilter && !nonVegFilter) dishes = dishes.filter(d => d.type === 'VEG');
    if (nonVegFilter && !vegFilter) dishes = dishes.filter(d => d.type === 'NON_VEG');
    return dishes;
  }, [selectedCategory, searchQuery, vegFilter, nonVegFilter]);

  const getSelectedCountByCategory = (category) => {
    return mockDishData.filter(d => d.mealType === category).filter(d => selectedDishes[d.id]).length;
  };

  return (
    <div>
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <VegToggle vegFilter={vegFilter} setVegFilter={setVegFilter} nonVegFilter={nonVegFilter} setNonVegFilter={setNonVegFilter} />
      <Tabs categories={categories} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} getSelectedCountByCategory={getSelectedCountByCategory} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
        {filteredDishes.map(dish => (
          <DishCard key={dish.id} dish={dish} showIngredients={showIngredients} />
        ))}
        {filteredDishes.length === 0 && (
          <div className="text-center py-12 col-span-full">
            <ChefHatIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No dishes found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DishList;

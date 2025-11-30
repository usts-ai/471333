import React from 'react';
import { motion } from 'framer-motion';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div className="overflow-x-auto pb-4 -mx-4 px-4">
      <div className="flex space-x-3 min-w-max">
        {categories.map((category, index) => (
          <motion.button
            key={category}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectCategory(category)}
            className={`px-4 md:px-6 py-2 md:py-3 rounded-full font-semibold text-sm md:text-base whitespace-nowrap transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-[#8B0000] text-white shadow-lg'
                : 'bg-white text-[#1C1C1C] hover:bg-[#FFDB58] hover:text-[#1C1C1C]'
            }`}
          >
            {category}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;

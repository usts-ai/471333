import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div
      initial={{ width: '100%', maxWidth: '600px' }}
      animate={isFocused ? { scale: 1.02 } : { scale: 1 }}
      className="relative mx-auto"
    >
      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Rechercher un article, un auteur..."
          className="w-full px-6 py-4 md:py-5 pl-14 md:pl-16 pr-14 md:pr-16 rounded-full bg-white/95 backdrop-blur-sm text-[#1C1C1C] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FFDB58] shadow-lg text-base md:text-lg"
        />
        <motion.div
          animate={{ rotate: isFocused ? 15 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute left-5 md:left-6 top-1/2 transform -translate-y-1/2"
        >
          <svg
            className="w-5 h-5 md:w-6 md:h-6 text-[#8B0000]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </motion.div>
        {value && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onChange('')}
            className="absolute right-5 md:right-6 top-1/2 transform -translate-y-1/2 p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
            aria-label="Effacer la recherche"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default SearchBar;

import React from 'react';
import { motion } from 'framer-motion';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  image: string;
  readTime: number;
  isFavorite: boolean;
}

interface ArticleCardProps {
  article: Article;
  onToggleFavorite: (id: number) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onToggleFavorite }) => {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer group"
    >
      <div className="relative overflow-hidden">
        <motion.img
          src={article.image}
          alt={article.title}
          className="w-full h-48 md:h-64 object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(article.id);
          }}
          className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-sm transition-colors ${
            article.isFavorite
              ? 'bg-[#8B0000] text-white'
              : 'bg-white/80 text-gray-600 hover:bg-white'
          }`}
          aria-label={article.isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          <svg
            className="w-5 h-5"
            fill={article.isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </motion.button>

        <div className="absolute bottom-4 left-4">
          <span className="px-3 py-1 bg-[#8B0000] text-white text-xs font-semibold rounded-full backdrop-blur-sm">
            {article.category}
          </span>
        </div>
      </div>

      <div className="p-5 md:p-6">
        <h3 className="text-xl md:text-2xl font-bold text-[#1C1C1C] mb-2 line-clamp-2 group-hover:text-[#8B0000] transition-colors">
          {article.title}
        </h3>
        <p className="text-gray-600 text-sm md:text-base mb-4 line-clamp-2">
          {article.excerpt}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {article.author}
            </span>
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {article.readTime} min
            </span>
          </div>
          <span className="text-[#8B0000] font-medium">{article.date}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ArticleCard;

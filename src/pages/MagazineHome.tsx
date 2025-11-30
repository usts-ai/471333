import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ArticleCard from '../components/ArticleCard';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/SearchBar';
import ReadingSettings from '../components/ReadingSettings';
import NotificationBadge from '../components/NotificationBadge';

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

const MagazineHome: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<Article[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [notifications] = useState<number>(3);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  const categories = ['Tous', 'Actualités', 'Culture', 'Technologie', 'Lifestyle', 'Voyage', 'Design'];

  const mockArticles: Article[] = [
    {
      id: 1,
      title: 'L\'avenir de la lecture numérique',
      excerpt: 'Découvrez comment les nouvelles technologies transforment notre façon de lire et d\'interagir avec le contenu...',
      category: 'Technologie',
      author: 'Marie Dubois',
      date: '15 Jan 2024',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop',
      readTime: 5,
      isFavorite: false
    },
    {
      id: 2,
      title: 'Les tendances design 2024',
      excerpt: 'Une exploration approfondie des mouvements esthétiques qui définissent cette année...',
      category: 'Design',
      author: 'Jean Martin',
      date: '14 Jan 2024',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
      readTime: 7,
      isFavorite: true
    },
    {
      id: 3,
      title: 'Voyage au cœur de l\'Italie',
      excerpt: 'Un périple à travers les plus belles régions italiennes, de la Toscane à la Sicile...',
      category: 'Voyage',
      author: 'Sophie Laurent',
      date: '13 Jan 2024',
      image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&h=600&fit=crop',
      readTime: 10,
      isFavorite: false
    },
    {
      id: 4,
      title: 'L\'art de la photographie moderne',
      excerpt: 'Comment capturer l\'essence d\'un moment avec les techniques contemporaines...',
      category: 'Culture',
      author: 'Pierre Moreau',
      date: '12 Jan 2024',
      image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&h=600&fit=crop',
      readTime: 6,
      isFavorite: true
    },
    {
      id: 5,
      title: 'Le minimalisme dans le lifestyle',
      excerpt: 'Adoptez un mode de vie épuré et découvrez les bienfaits du minimalisme...',
      category: 'Lifestyle',
      author: 'Emma Rousseau',
      date: '11 Jan 2024',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop',
      readTime: 8,
      isFavorite: false
    },
    {
      id: 6,
      title: 'Innovations technologiques à suivre',
      excerpt: 'Les technologies émergentes qui vont révolutionner notre quotidien...',
      category: 'Technologie',
      author: 'Lucas Bernard',
      date: '10 Jan 2024',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop',
      readTime: 9,
      isFavorite: false
    },
    {
      id: 7,
      title: 'Les festivals culturels à ne pas manquer',
      excerpt: 'Un guide complet des événements culturels incontournables de cette année...',
      category: 'Culture',
      author: 'Claire Petit',
      date: '9 Jan 2024',
      image: 'https://images.unsplash.com/photo-1478147427282-58a87ed120c7?w=800&h=600&fit=crop',
      readTime: 6,
      isFavorite: true
    },
    {
      id: 8,
      title: 'Actualités du monde de l\'art',
      excerpt: 'Les dernières nouvelles et expositions à découvrir dans les musées parisiens...',
      category: 'Actualités',
      author: 'Antoine Durand',
      date: '8 Jan 2024',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop',
      readTime: 5,
      isFavorite: false
    }
  ];

  useEffect(() => {
    setArticles(mockArticles);
    setFilteredArticles(mockArticles);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let filtered = articles;

    if (selectedCategory !== 'Tous') {
      filtered = filtered.filter(article => article.category === selectedCategory);
    }

    if (searchQuery.trim() !== '') {
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.author.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredArticles(filtered);
  }, [selectedCategory, searchQuery, articles]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFavorite = (id: number) => {
    setArticles(prevArticles =>
      prevArticles.map(article =>
        article.id === id ? { ...article, isFavorite: !article.isFavorite } : article
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF3E0]">
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[#1C1C1C] shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2"
            >
              <h1 className="text-2xl md:text-3xl font-bold text-[#8B0000]">
                Speranza
              </h1>
              <span className="text-sm md:text-base text-[#1C1C1C] font-light">Magazine</span>
            </motion.div>

            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowSettings(!showSettings)}
                className="relative p-2 rounded-full bg-[#FFDB58] text-[#1C1C1C] hover:bg-[#FFC107] transition-colors"
                aria-label="Paramètres de lecture"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </motion.button>

              <NotificationBadge count={notifications} />
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {showSettings && (
          <ReadingSettings onClose={() => setShowSettings(false)} />
        )}
      </AnimatePresence>

      <main className="pt-16 md:pt-20">
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden bg-gradient-to-br from-[#1C1C1C] via-[#8B0000] to-[#1C1C1C] py-12 md:py-20"
        >
          <div className="absolute inset-0 opacity-10">
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
              }}
            ></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h2
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold text-white mb-4"
            >
              Découvrez l'excellence
            </motion.h2>
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg md:text-xl text-[#FFDB58] mb-8 max-w-2xl mx-auto"
            >
              Une sélection premium d'articles et d'éditions numériques pour enrichir votre quotidien
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
              />
            </motion.div>
          </div>
        </motion.section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8"
          >
            {filteredArticles.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                <AnimatePresence mode="popLayout">
                  {filteredArticles.map((article, index) => (
                    <motion.div
                      key={article.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      layout
                    >
                      <ArticleCard
                        article={article}
                        onToggleFavorite={toggleFavorite}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <p className="text-xl text-[#1C1C1C] mb-4">Aucun article trouvé</p>
                <p className="text-[#8B0000]">Essayez de modifier vos critères de recherche</p>
              </motion.div>
            )}
          </motion.div>
        </section>
      </main>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="bg-[#1C1C1C] text-white mt-16 md:mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ y: -5 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-bold text-[#FFDB58]">Speranza Magazine</h3>
              <p className="text-gray-400">
                Votre source premium d'articles et d'éditions numériques. Découvrez l'excellence à chaque page.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-bold text-[#FFDB58]">Navigation</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <button className="hover:text-[#FFDB58] transition-colors cursor-pointer">Articles</button>
                </li>
                <li>
                  <button className="hover:text-[#FFDB58] transition-colors cursor-pointer">Catégories</button>
                </li>
                <li>
                  <button className="hover:text-[#FFDB58] transition-colors cursor-pointer">Favoris</button>
                </li>
                <li>
                  <button className="hover:text-[#FFDB58] transition-colors cursor-pointer">À propos</button>
                </li>
              </ul>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-bold text-[#FFDB58]">Suivez-nous</h3>
              <div className="flex space-x-4">
                {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                  <motion.button
                    key={social}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full bg-[#8B0000] flex items-center justify-center hover:bg-[#FFDB58] transition-colors"
                    aria-label={social}
                  >
                    <span className="text-white text-sm font-bold">{social[0].toUpperCase()}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Speranza Magazine. Tous droits réservés.</p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default MagazineHome;

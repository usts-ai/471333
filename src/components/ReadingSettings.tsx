import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ReadingSettingsProps {
  onClose: () => void;
}

const ReadingSettings: React.FC<ReadingSettingsProps> = ({ onClose }) => {
  const [fontSize, setFontSize] = useState(16);
  const [fontFamily, setFontFamily] = useState('sans-serif');
  const [theme, setTheme] = useState('light');

  const fonts = [
    { name: 'Sans-serif', value: 'sans-serif' },
    { name: 'Serif', value: 'serif' },
    { name: 'Monospace', value: 'monospace' },
  ];

  const themes = [
    { name: 'Clair', value: 'light' },
    { name: 'Sombre', value: 'dark' },
    { name: 'Sépia', value: 'sepia' },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        >
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
            <h2 className="text-2xl font-bold text-[#1C1C1C]">Paramètres de lecture</h2>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Fermer"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.button>
          </div>

          <div className="p-6 space-y-8">
            <div>
              <label className="block text-lg font-semibold text-[#1C1C1C] mb-4">
                Taille de police
              </label>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600 w-12">Aa</span>
                <input
                  type="range"
                  min="12"
                  max="24"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#8B0000]"
                />
                <span className="text-sm font-semibold text-[#8B0000] w-12 text-right">{fontSize}px</span>
              </div>
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p style={{ fontSize: `${fontSize}px` }} className="text-[#1C1C1C]">
                  Exemple de texte avec cette taille de police. Lisez confortablement.
                </p>
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-[#1C1C1C] mb-4">
                Police de caractères
              </label>
              <div className="grid grid-cols-3 gap-3">
                {fonts.map((font) => (
                  <motion.button
                    key={font.value}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setFontFamily(font.value)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      fontFamily === font.value
                        ? 'border-[#8B0000] bg-[#8B0000]/10'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <p style={{ fontFamily: font.value }} className="text-sm font-semibold text-[#1C1C1C]">
                      {font.name}
                    </p>
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-[#1C1C1C] mb-4">
                Thème de lecture
              </label>
              <div className="grid grid-cols-3 gap-3">
                {themes.map((themeOption) => (
                  <motion.button
                    key={themeOption.value}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setTheme(themeOption.value)}
                    className={`p-4 rounded-xl border-2 transition-all relative ${
                      theme === themeOption.value
                        ? 'border-[#8B0000] bg-[#8B0000]/10'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div
                      className={`h-8 rounded ${
                        themeOption.value === 'light'
                          ? 'bg-white border border-gray-300'
                          : themeOption.value === 'dark'
                          ? 'bg-[#1C1C1C]'
                          : 'bg-[#FAF3E0]'
                      }`}
                    />
                    <p className="text-xs font-semibold text-[#1C1C1C] mt-2">{themeOption.name}</p>
                  </motion.button>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-[#8B0000] text-white rounded-xl font-semibold text-lg shadow-lg hover:bg-[#A00000] transition-colors"
            >
              Appliquer les paramètres
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ReadingSettings;

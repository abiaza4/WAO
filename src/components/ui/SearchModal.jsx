import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { navigation, programs, blogPosts } from '../../data/content';

const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const searchData = [
      ...navigation.map(item => ({ type: 'Navigation', title: item.name, path: item.path })),
      ...programs.map(item => ({ type: 'Program', title: item.title, path: '/programs' })),
      ...blogPosts.map(item => ({ type: 'News', title: item.title, path: '/resources' }))
    ];

    const filtered = searchData.filter(item =>
      item.title.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered.slice(0, 10));
  }, [query]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 z-50 flex items-start justify-center pt-20"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-lg shadow-2xl w-full max-w-2xl mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center border-b p-4">
              <Search className="w-5 h-5 text-gray-400 mr-3" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for programs, news, pages..."
                className="flex-1 text-lg outline-none"
              />
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-4">
              {results.length > 0 ? (
                <div className="space-y-2">
                  {results.map((result, index) => (
                    <Link
                      key={index}
                      to={result.path}
                      onClick={onClose}
                      className="block p-3 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <p className="font-medium text-secondary">{result.title}</p>
                      <p className="text-sm text-gray-500">{result.type}</p>
                    </Link>
                  ))}
                </div>
              ) : query ? (
                <p className="text-center text-gray-500 py-8">No results found for "{query}"</p>
              ) : (
                <p className="text-center text-gray-500 py-8">Start typing to search...</p>
              )}
            </div>

            <div className="border-t p-4 text-sm text-gray-500">
              Press <kbd className="px-2 py-1 bg-gray-100 rounded">Esc</kbd> to close
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;
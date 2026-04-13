import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, Search, ArrowRight } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 py-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          {/* 404 Number */}
          <div className="mb-8">
            <h1 className="text-[150px] md:text-[200px] font-bold text-primary/20 leading-none">
              404
            </h1>
          </div>

          {/* Content */}
          <div className="max-w-md mx-auto">
            <h2 className="text-3xl font-bold text-secondary mb-4">
              Page Not Found
            </h2>
            <p className="text-secondary-light text-lg mb-8">
              Sorry, we couldn't find the page you're looking for. 
              It might have been moved or doesn't exist.
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors"
              >
                <Home className="w-5 h-5" />
                Go Home
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary font-medium rounded-lg hover:bg-primary hover:text-white transition-colors"
              >
                <Search className="w-5 h-5" />
                Contact Us
              </Link>
            </div>
          </div>

          {/* Suggested Links */}
          <div className="mt-16 max-w-xl mx-auto">
            <h3 className="text-lg font-semibold text-secondary mb-4">You might want to visit:</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Programs', path: '/programs' },
                { name: 'Events', path: '/events' },
                { name: 'Resources', path: '/resources' },
                { name: 'Contact', path: '/contact' },
                { name: 'Donate', path: '/donate' }
              ].map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="flex items-center gap-1 px-4 py-2 bg-white text-secondary rounded-lg shadow-sm hover:text-primary hover:shadow-md transition-all"
                >
                  {link.name}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
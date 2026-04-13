import { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, Search } from 'lucide-react';
import { navigation, contactInfo } from '../../data/content';

const Header = ({ onSearchClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDropdownToggle = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-lg'
          : 'bg-transparent'
      }`}
    >
      {/* Top Bar */}
      <div className="hidden lg:block bg-primary py-2">
        <div className="container">
          <div className="flex justify-between items-center text-sm text-white">
            {/* Left - Contact Info */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <a href={`mailto:${contactInfo.emails[0]}`} className="hover:text-white/80 transition-colors">
                  {contactInfo.emails[0]}
                </a>
              </div>
              <span className="text-white/50">|</span>
              <div className="flex items-center gap-2">
                <a href={`mailto:${contactInfo.emails[1]}`} className="hover:text-white/80 transition-colors">
                  {contactInfo.emails[1]}
                </a>
              </div>
            </div>

            {/* Right - Phone & Address */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.773-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="hover:text-white/80 transition-colors font-medium whitespace-nowrap">
                  {contactInfo.phone}
                </a>
              </div>
              <span className="text-white/50">|</span>
              <div className="flex items-center gap-2 max-w-[250px]">
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span className="whitespace-normal leading-tight text-xs">{contactInfo.address}</span>
              </div>
              <span className="text-white/50">|</span>
              <Link to="/admin" className="hover:text-white/80 transition-colors font-medium">
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white shadow-md border-b border-gray-100 transition-all duration-300">
        <div className="container">
          <div className="flex justify-between items-center py-4">
            {/* Logo + Title */}
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/images/logos/cropped-LOGO.png"
                alt="WAO Logo"
                className="h-14 w-auto"
              />
              <div className="hidden md:block">
                <h1 className="text-xl font-bold text-primary">WOMEN ADVANCEMENT</h1>
                <p className="text-xs text-secondary-light">ORGANIZATION (WAO)</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-2" ref={dropdownRef}>
              {navigation.map((item, index) => (
                <div key={item.name} className="relative">
                  {item.dropdown ? (
                    <>
                      <button
                        onClick={() => handleDropdownToggle(index)}
                        className="flex items-center gap-1 px-4 py-2 text-secondary hover:text-primary font-medium transition-colors"
                      >
                        {item.name}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            activeDropdown === index ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {activeDropdown === index && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-xl py-2 min-w-48"
                          >
                            {item.dropdown.map((subItem) => (
                              <Link
                                key={subItem.path}
                                to={subItem.path}
                                className="block px-4 py-2 text-secondary hover:text-primary hover:bg-gray-50 transition-colors"
                                onClick={() => setActiveDropdown(null)}
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : item.isButton ? (
                    <Link
                      to={item.path}
                      className="px-6 py-2.5 bg-primary text-white font-medium rounded-md hover:bg-primary-dark transition-colors"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `px-4 py-2 font-medium transition-colors ${
                          isActive
                            ? 'text-primary'
                            : 'text-secondary hover:text-primary'
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                  )}
                </div>
              ))}
            </nav>

            {/* Search & Mobile Menu */}
            <div className="flex items-center gap-3">
              <button
                onClick={onSearchClick}
                className="p-2 text-secondary hover:text-primary transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 text-secondary hover:text-primary"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
        )}
      </AnimatePresence>
    </header>
  );
};

const MobileMenu = ({ isOpen, onClose }) => {
  const [expandedDropdown, setExpandedDropdown] = useState(null);

  return (
    <>
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 lg:hidden"
        onClick={onClose}
      />

      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="fixed top-0 right-0 bottom-0 w-80 bg-white z-50 lg:hidden overflow-y-auto"
      >
        <div className="flex justify-between items-center p-4 border-b">
          <img
            src="/images/logos/cropped-LOGO.png"
            alt="WAO Logo"
            className="h-10"
          />
          <button onClick={onClose} className="p-2 text-secondary hover:text-primary">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-4">
          <Link
            to="/admin"
            className="block w-full mb-4 py-3 text-center bg-primary text-white font-medium rounded-md"
            onClick={onClose}
          >
            Login
          </Link>
          
          {navigation.map((item, index) => (
            <div key={item.name} className="border-b border-gray-100">
              {item.dropdown ? (
                <div>
                  <button
                    onClick={() =>
                      setExpandedDropdown(expandedDropdown === index ? null : index)
                    }
                    className="flex items-center justify-between w-full py-3 text-secondary font-medium"
                  >
                    {item.name}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        expandedDropdown === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {expandedDropdown === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.path}
                            to={subItem.path}
                            className="block py-2 pl-4 text-secondary hover:text-primary"
                            onClick={onClose}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : item.isButton ? (
                <Link
                  to={item.path}
                  className="block py-3 text-center bg-primary text-white font-medium rounded-md"
                  onClick={onClose}
                >
                  {item.name}
                </Link>
              ) : (
                <Link
                  to={item.path}
                  className="block py-3 text-secondary font-medium"
                  onClick={onClose}
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </motion.div>
    </>
  );
};

export default Header;
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

const CookieConsent = () => {
  const [consent, setConsent] = useLocalStorage('cookie-consent', null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!consent) {
      setIsVisible(true);
    }
  }, [consent]);

  const acceptCookies = () => {
    setConsent('accepted');
    setIsVisible(false);
  };

  const declineCookies = () => {
    setConsent('declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 100 }}
        className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t z-40 p-4"
      >
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Cookie className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-secondary mb-1">Cookie Notice</h3>
                <p className="text-sm text-secondary-light">
                  We use cookies to improve your experience. By continuing to visit this site you agree to our use of cookies.
                </p>
              </div>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <button
                onClick={declineCookies}
                className="px-4 py-2 text-secondary hover:bg-gray-100 rounded-lg transition-colors"
              >
                Decline
              </button>
              <button
                onClick={acceptCookies}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CookieConsent;
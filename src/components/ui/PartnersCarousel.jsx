import { motion } from 'framer-motion';
import { partners } from '../../data/content';

const PartnersCarousel = () => {
  const duplicatedPartners = [...partners, ...partners];

  return (
    <section className="py-16 bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-secondary mb-4">Our Partners</h2>
          <div className="h-1 w-16 bg-primary rounded mx-auto" />
        </div>

        <div className="overflow-hidden relative">
          <motion.div
            className="flex gap-8"
            animate={{ x: [0, -50 * partners.length + '%'] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 50,
                ease: 'linear'
              }
            }}
            style={{
              width: 'fit-content'
            }}
          >
            {duplicatedPartners.map((partner, index) => (
              <motion.div
                key={`${partner.name}-${index}`}
                className="flex-shrink-0 w-40 h-24 flex items-center justify-center p-4 bg-gray-50 rounded-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PartnersCarousel;
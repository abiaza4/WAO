import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import { aboutContent } from '../data/content';

const History = () => {
  return (
    <>
      {/* Hero Banner */}
      <div className="relative h-64 md:h-80 bg-primary">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/heroes/IMG_0122-2.jpg)' }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <div className="relative h-full flex items-center">
          <div className="container">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold text-white"
            >
              Our History
            </motion.h1>
          </div>
        </div>
      </div>

      {/* History Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionTitle title="Our History" align="left" />
              <p className="text-secondary-light text-lg leading-relaxed mb-6">
                {aboutContent.subtitle}
              </p>
              <p className="text-secondary font-medium mb-4">Purposely established to;</p>
              <ul className="space-y-3">
                {aboutContent.established.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-secondary-light">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={aboutContent.image}
                alt="WAO History"
                className="rounded-lg shadow-xl"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default History;
import { motion } from 'framer-motion';
import { Globe, Eye, Target, Shield, Heart } from 'lucide-react';

const iconMap = {
  globe: Globe,
  eye: Eye,
  target: Target,
  shield: Shield,
  heart: Heart
};

const FeatureCard = ({ feature, index }) => {
  const IconComponent = iconMap[feature.icon] || Globe;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
    >
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
        <IconComponent className="w-8 h-8 text-primary" />
      </div>
      <h3 className="text-xl font-semibold text-secondary mb-3">{feature.title}</h3>
      <p className="text-secondary-light leading-relaxed">{feature.description}</p>
    </motion.div>
  );
};

export default FeatureCard;
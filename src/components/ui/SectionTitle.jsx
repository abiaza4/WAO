import { motion } from 'framer-motion';

const SectionTitle = ({ title, subtitle, align = 'center' }) => {
  const alignmentClasses = {
    center: 'text-center',
    left: 'text-left',
    right: 'text-right'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${alignmentClasses[align]}`}
    >
      {subtitle && (
        <p className="text-primary font-medium mb-2">{subtitle}</p>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">{title}</h2>
      <div className={`h-1 w-16 bg-primary rounded ${align === 'center' ? 'mx-auto' : align === 'right' ? 'ml-auto' : ''}`} />
    </motion.div>
  );
};

export default SectionTitle;
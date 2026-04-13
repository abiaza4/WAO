import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import HeroSlider from '../components/ui/HeroSlider';
import SectionTitle from '../components/ui/SectionTitle';
import FeatureCard from '../components/ui/FeatureCard';
import ProgramCard from '../components/ui/ProgramCard';
import TestimonialSlider from '../components/ui/TestimonialSlider';
import PartnersCarousel from '../components/ui/PartnersCarousel';
import { aboutContent, features, programs } from '../data/content';

const Home = () => {
  return (
    <>
      {/* Hero Slider */}
      <HeroSlider />

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
                {aboutContent.title}
              </h2>
              <p className="text-secondary-light text-lg mb-6 leading-relaxed">
                {aboutContent.subtitle}
              </p>
              <p className="text-secondary font-medium mb-4">Purposely established to;</p>
              <ul className="space-y-3 mb-8">
                {aboutContent.established.slice(0, 4).map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-secondary-light">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors"
              >
                Read More
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <img
                src={aboutContent.image}
                alt="WAO Team"
                className="rounded-lg shadow-2xl"
                loading="lazy"
              />
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary rounded-lg -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <SectionTitle title="Who We Are" subtitle="Learn more about our organization" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={feature.id} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <SectionTitle title="Our Programs" subtitle="What we do to empower communities" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((program, index) => (
              <ProgramCard key={program.id} program={program} index={index} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary font-medium rounded-lg hover:bg-primary hover:text-white transition-colors"
            >
              View All Programs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: aboutContent.stats.staff, label: 'Staff Members' },
              { value: aboutContent.stats.states, label: 'States Covered' },
              { value: aboutContent.stats.beneficiaries, label: 'Beneficiaries' },
              { value: aboutContent.stats.years, label: 'Years of Service' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <p className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-white/80">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialSlider />

      {/* Partners */}
      <PartnersCarousel />

      {/* CTA Section */}
      <section className="py-20 bg-secondary">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Join Us in Making a Difference
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Your support can help us continue our work in empowering women and youth 
              across South Sudan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/donate"
                className="px-8 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-light transition-colors"
              >
                Donate Now
              </Link>
              <Link
                to="/contact"
                className="px-8 py-3 border-2 border-white text-white font-medium rounded-lg hover:bg-white hover:text-secondary transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;
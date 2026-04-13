import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Building2 } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import ProgramCard from '../components/ui/ProgramCard';
import { programs, currentProjects } from '../data/content';

const Programs = () => {
  return (
    <>
      {/* Hero Banner */}
      <div className="relative h-64 md:h-80 bg-primary">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/heroes/IMG_8878-1.jpg)' }}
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
              Our Programs
            </motion.h1>
          </div>
        </div>
      </div>

      {/* Programs Overview */}
      <section id="overview" className="py-20 bg-white">
        <div className="container">
          <SectionTitle title="Overview of Programs" subtitle="Our key focus areas" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {programs.map((program, index) => (
              <ProgramCard key={program.id} program={program} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Program Details */}
      {programs.map((program) => (
        <section 
          key={program.id} 
          id={program.id}
          className="py-16 bg-gray-50"
        >
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg overflow-hidden shadow-lg"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="h-64 lg:h-auto">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-8 lg:p-12">
                  <h3 className="text-2xl font-bold text-secondary mb-4">{program.title}</h3>
                  <p className="text-secondary-light mb-6 leading-relaxed">
                    {program.description}
                  </p>
                  <h4 className="font-semibold text-secondary mb-3">Key Activities:</h4>
                  <ul className="space-y-2">
                    {program.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-secondary-light">
                        <span className="w-2 h-2 bg-primary rounded-full" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* Current Projects */}
      <section id="projects" className="py-20 bg-white">
        <div className="container">
          <SectionTitle title="Current Projects" subtitle="Our ongoing work" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {currentProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-secondary-light mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {project.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Building2 className="w-4 h-4" />
                      {project.partner}
                    </span>
                  </div>
                  <h4 className="text-lg font-semibold text-secondary mb-2">{project.title}</h4>
                  <p className="text-secondary-light text-sm line-clamp-2">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">Support Our Programs</h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Your support helps us continue our vital work in empowering communities across South Sudan.
            </p>
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 px-8 py-3 bg-white text-primary font-medium rounded-lg hover:bg-gray-100 transition-colors"
            >
              Donate Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Programs;
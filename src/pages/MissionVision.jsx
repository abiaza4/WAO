import { motion } from 'framer-motion';
import { Globe, Eye, Target, Shield, Heart, Users, Handshake, Scale } from 'lucide-react';

const MissionVision = () => {
  const sections = [
    {
      title: 'Geographical Coverage',
      description: 'Central Equatorial, Western Bahar El Ghazel, Lake\'s state, Western Equatorial, Jonglei state, Upper Nile, Unity, Eastern and Western Equatoria States and one administrative area of Abyei.',
      icon: Globe,
      color: 'bg-blue-500'
    },
    {
      title: 'Our Vision',
      description: 'Resilient society with sustainable services.',
      icon: Eye,
      color: 'bg-teal-500'
    },
    {
      title: 'Our Mission',
      description: 'To reduce illiteracy among women and out of school youth, improve their livelihoods, protect their rights and increase their participation in socio-economic activities.',
      icon: Target,
      color: 'bg-green-500'
    },
    {
      title: 'Our Mandate',
      description: 'To empower women to participate in social and economic development in order to achieve their potential.',
      icon: Shield,
      color: 'bg-orange-500'
    }
  ];

  const coreValues = [
    { title: 'Integrity', desc: 'Accountability and transparency', icon: Scale },
    { title: 'Do No Harm', desc: 'Adherence to principle and neutrality', icon: Heart },
    { title: 'Equity', desc: 'Equity and justice', icon: Users },
    { title: 'Partnership', desc: 'Effective partnership with development actors, Government, private sector and community engagement', icon: Handshake },
    { title: 'Compassion', desc: 'Compassion and solidarity with the conflict and disaster affected community', icon: Heart }
  ];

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
              Mission & Vision
            </motion.h1>
          </div>
        </div>
      </div>

      {/* Main Info Cards Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary mb-4">What Guides Our Work</h2>
            <div className="h-1 w-20 bg-primary mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`${section.color} h-2`} />
                <div className="p-8">
                  <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                    <section.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-secondary mb-3">{section.title}</h3>
                  <p className="text-secondary-light leading-relaxed">{section.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary mb-4">Our Core Values</h2>
            <div className="h-1 w-20 bg-primary mx-auto"></div>
            <p className="text-secondary-light mt-4 max-w-2xl mx-auto">
              The principles that guide everything we do at Women Advancement Organization
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-xl p-6 text-center hover:bg-primary/5 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <value.icon className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-lg font-bold text-secondary mb-2">{value.title}</h3>
                <p className="text-secondary-light text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About WAO Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-8 md:p-12"
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-32 h-32 flex-shrink-0">
                  <img
                    src="/images/logos/cropped-LOGO.png"
                    alt="WAO Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-secondary mb-4">About WAO</h2>
                  <p className="text-secondary-light leading-relaxed">
                    Women Advancement Organization (WAO) is a national non-profit Organization (NNGO), founded in 2012 in Juba, South Sudan, registered by the Relief and Rehabilitation Commission (RRC) registration No.439.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MissionVision;
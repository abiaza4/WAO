import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import { events, pastEvents } from '../data/content';

const Events = () => {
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
              Events
            </motion.h1>
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <section id="upcoming" className="py-20 bg-white">
        <div className="container">
          <SectionTitle title="Upcoming Events" subtitle="Join us at our upcoming events" />
          
          <div className="space-y-6 mt-12">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                  <div className="md:col-span-1">
                    <div className="bg-primary/10 rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold text-primary">
                        {new Date(event.date).getDate()}
                      </p>
                      <p className="text-secondary-light">
                        {new Date(event.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <div className="md:col-span-3">
                    <h3 className="text-xl font-semibold text-secondary mb-2">{event.title}</h3>
                    <p className="text-secondary-light mb-4">{event.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-secondary-light">
                      <span className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {event.location}
                      </span>
                      <span className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {event.date}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section id="past" className="py-20 bg-gray-50">
        <div className="container">
          <SectionTitle title="Past Events" subtitle="Highlights from our previous events" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {pastEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="h-48 bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-16 h-16 text-primary/30" />
                </div>
                <div className="p-6">
                  <p className="text-sm text-primary font-medium mb-2">{event.date}</p>
                  <h4 className="text-lg font-semibold text-secondary mb-2">{event.title}</h4>
                  <p className="text-secondary-light text-sm mb-3">{event.description}</p>
                  <div className="flex items-center gap-2 text-secondary-light text-sm">
                    <MapPin className="w-4 h-4" />
                    {event.location}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold text-secondary mb-4">Organize an Event with Us?</h2>
          <p className="text-secondary-light text-lg mb-8 max-w-2xl mx-auto">
            Interested in partnering with WAO for an event? Get in touch with us.
          </p>
          <a
            href="mailto:info@womenadvancement.org"
            className="inline-block px-8 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors"
          >
            Contact Us
          </a>
        </div>
      </section>
    </>
  );
};

export default Events;
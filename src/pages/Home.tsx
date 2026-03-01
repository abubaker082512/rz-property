import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Shield, TrendingUp, Zap, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROPERTIES, TESTIMONIALS } from '../data';
import PropertyCard from '../components/PropertyCard';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center px-6">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600607687940-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury Home"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-silver text-sm font-semibold mb-6">
              Premium Real Estate Services
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-6">
              Find Your Dream <br />
              <span className="text-gradient">Property with RZ</span>
            </h1>
            <p className="text-slate-300 text-lg md:text-xl mb-10 leading-relaxed">
              Experience the pinnacle of luxury living. Buy, sell, and invest in the world's most exclusive properties with confidence and ease.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/properties"
                className="px-8 py-4 bg-white text-navy-900 rounded-full font-bold text-lg hover:bg-silver transition-all flex items-center justify-center gap-2 group"
              >
                View Properties
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-transparent border border-white/30 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Featured Listings */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-display font-bold text-white mb-4">Featured Listings</h2>
            <p className="text-slate-400 max-w-lg">
              Explore our hand-picked selection of the most prestigious properties currently on the market.
            </p>
          </div>
          <Link
            to="/properties"
            className="text-white font-semibold flex items-center gap-2 hover:text-silver transition-colors"
          >
            View All Properties <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROPERTIES.slice(0, 3).map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-white mb-4">Why Choose RZ Property</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We combine deep market expertise with a personalized approach to deliver exceptional results for our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: Shield,
                title: 'Unwavering Trust',
                desc: 'We prioritize transparency and integrity in every transaction, ensuring your peace of mind.'
              },
              {
                icon: TrendingUp,
                title: 'Market Expertise',
                desc: 'Our specialists have decades of experience in the luxury real estate market worldwide.'
              },
              {
                icon: Zap,
                title: 'Fast & Seamless Deals',
                desc: 'We leverage technology and our vast network to close deals efficiently and effectively.'
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center group"
              >
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-white group-hover:text-navy-900 transition-all duration-500">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold text-white mb-4">What Our Clients Say</h2>
          <div className="flex justify-center gap-1 text-silver mb-8">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl relative"
            >
              <p className="text-slate-300 italic mb-8 leading-relaxed">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border border-white/20"
                />
                <div>
                  <h4 className="text-white font-bold">{t.name}</h4>
                  <p className="text-slate-500 text-sm">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto relative rounded-[3rem] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=2000"
            alt="CTA Background"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-navy-900/90 backdrop-blur-sm" />
          
          <div className="relative z-10 py-20 px-12 text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">
              Ready to Find Your <br /> Next Investment?
            </h2>
            <p className="text-slate-300 text-lg mb-12 max-w-2xl mx-auto">
              Our consultants are ready to help you find the perfect property that matches your lifestyle and investment goals.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-white text-navy-900 rounded-full font-bold text-lg hover:bg-silver transition-all"
            >
              Get Started Now <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

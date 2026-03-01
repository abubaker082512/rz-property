import React from 'react';
import { motion } from 'motion/react';
import { Shield, Target, Users, Award, CheckCircle2 } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-32 pb-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-silver font-semibold tracking-widest uppercase text-sm mb-4 block">Our Story</span>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-8 leading-tight">
              Excellence in <br />
              <span className="text-gradient">Luxury Real Estate</span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Founded on the principles of integrity and excellence, RZ Property has grown to become a leader in the luxury real estate market. We specialize in connecting discerning clients with the world's most exceptional properties.
            </p>
            <p className="text-slate-400 text-lg leading-relaxed">
              Our journey began with a simple mission: to redefine the real estate experience through personalized service, deep market insight, and an unwavering commitment to our clients' success.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000"
                alt="Office"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 glass p-8 rounded-3xl hidden md:block">
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-white">15+</div>
                <div className="text-slate-400 text-sm leading-tight">Years of <br /> Experience</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          <div className="glass p-12 rounded-[2.5rem] border-white/10">
            <Target className="text-white mb-6" size={40} />
            <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
            <p className="text-slate-400 leading-relaxed">
              To provide unparalleled real estate services that exceed expectations, fostering long-term relationships built on trust, transparency, and exceptional results.
            </p>
          </div>
          <div className="glass p-12 rounded-[2.5rem] border-white/10">
            <Shield className="text-white mb-6" size={40} />
            <h2 className="text-3xl font-bold text-white mb-6">Our Vision</h2>
            <p className="text-slate-400 leading-relaxed">
              To be the global benchmark for luxury real estate, recognized for our innovation, market leadership, and the extraordinary value we bring to our clients.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold text-white mb-4">Meet Our Leadership</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Our team of dedicated professionals brings a wealth of experience and a passion for excellence to every client interaction.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { name: 'Robert Zhang', role: 'Founder & CEO', img: 'https://i.pravatar.cc/300?u=robert' },
            { name: 'Elena Vance', role: 'Managing Director', img: 'https://i.pravatar.cc/300?u=elena' },
            { name: 'Marcus Thorne', role: 'Head of Investments', img: 'https://i.pravatar.cc/300?u=marcus' },
            { name: 'Sophia Chen', role: 'Chief Marketing Officer', img: 'https://i.pravatar.cc/300?u=sophia' }
          ].map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="aspect-square rounded-3xl overflow-hidden mb-6 border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-500">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold text-white">{member.name}</h3>
              <p className="text-slate-500">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;

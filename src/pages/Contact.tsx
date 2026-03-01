import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-display font-bold text-white mb-4">Get In Touch</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Whether you're looking to buy, sell, or invest, our team is here to provide expert guidance and support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="glass p-8 rounded-3xl border-white/10">
              <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                <MessageSquare className="text-silver" /> Contact Information
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                    <Phone size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm mb-1">Call Us</p>
                    <p className="text-white font-medium">+971 4 123 4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                    <Mail size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm mb-1">Email Us</p>
                    <p className="text-white font-medium">info@rzproperty.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm mb-1">Visit Us</p>
                    <p className="text-white font-medium">123 Luxury Way, Downtown District, Dubai, UAE</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                    <Clock size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm mb-1">Working Hours</p>
                    <p className="text-white font-medium">Mon - Sat: 9:00 AM - 7:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 relative">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000"
                alt="Map Placeholder"
                className="w-full h-full object-cover opacity-50 grayscale"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass px-6 py-3 rounded-full text-white font-bold border-white/20">
                  Interactive Map
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="glass p-10 rounded-[2.5rem] border-white/10">
              <h3 className="text-2xl font-bold text-white mb-8">Send Us a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm text-slate-400 ml-1">Full Name</label>
                    <input
                      type="text"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-slate-400 ml-1">Email Address</label>
                    <input
                      type="email"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm text-slate-400 ml-1">Phone Number</label>
                    <input
                      type="tel"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all"
                      placeholder="+971 50 123 4567"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-slate-400 ml-1">Subject</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all appearance-none">
                      <option className="bg-navy-900">Buying a Property</option>
                      <option className="bg-navy-900">Selling a Property</option>
                      <option className="bg-navy-900">Investment Inquiry</option>
                      <option className="bg-navy-900">Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-slate-400 ml-1">Message</label>
                  <textarea
                    rows={6}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all resize-none"
                    placeholder="Tell us more about your requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-5 bg-white text-navy-900 rounded-2xl font-bold text-lg hover:bg-silver transition-all flex items-center justify-center gap-2"
                >
                  Send Message <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

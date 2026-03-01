import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { BedDouble, Bath, Square, MapPin, CheckCircle2, ArrowLeft, Send } from 'lucide-react';
import { PROPERTIES } from '../data';

const PropertyDetails = () => {
  const { id } = useParams();
  const property = PROPERTIES.find(p => p.id === id);

  if (!property) {
    return (
      <div className="pt-32 pb-24 px-6 text-center">
        <h1 className="text-2xl text-white">Property not found</h1>
        <Link to="/properties" className="text-silver underline mt-4 inline-block">Back to listings</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <Link to="/properties" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8">
          <ArrowLeft size={20} /> Back to listings
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Gallery */}
            <div className="space-y-4">
              <div className="aspect-video rounded-[2.5rem] overflow-hidden border border-white/10">
                <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
              </div>
              {property.gallery.length > 0 && (
                <div className="grid grid-cols-3 gap-4">
                  {property.gallery.map((img, i) => (
                    <div key={i} className="aspect-video rounded-2xl overflow-hidden border border-white/10">
                      <img src={img} alt={`${property.title} ${i}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-4xl font-display font-bold text-white mb-2">{property.title}</h1>
                  <div className="flex items-center gap-2 text-slate-400">
                    <MapPin size={18} />
                    <span>{property.location}</span>
                  </div>
                </div>
                <div className="text-3xl font-bold text-white">{property.price}</div>
              </div>

              <div className="flex gap-8 py-6 border-y border-white/5">
                <div className="flex items-center gap-3">
                  <BedDouble className="text-silver" />
                  <span className="text-white font-medium">{property.beds} Bedrooms</span>
                </div>
                <div className="flex items-center gap-3">
                  <Bath className="text-silver" />
                  <span className="text-white font-medium">{property.baths} Bathrooms</span>
                </div>
                <div className="flex items-center gap-3">
                  <Square className="text-silver" />
                  <span className="text-white font-medium">{property.sqft} sqft</span>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Description</h3>
                <p className="text-slate-400 leading-relaxed text-lg">
                  {property.description}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Features & Amenities</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {property.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-slate-300">
                      <CheckCircle2 size={18} className="text-silver" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Inquiry Form */}
          <div className="lg:col-span-1">
            <div className="glass p-8 rounded-[2.5rem] border-white/10 sticky top-32">
              <h3 className="text-2xl font-bold text-white mb-6">Inquire About Property</h3>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all"
                />
                <textarea
                  rows={4}
                  placeholder="I'm interested in this property..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-4 bg-white text-navy-900 rounded-xl font-bold hover:bg-silver transition-all flex items-center justify-center gap-2"
                >
                  Send Inquiry <Send size={18} />
                </button>
              </form>
              <div className="mt-8 pt-8 border-t border-white/5">
                <p className="text-slate-500 text-sm text-center">
                  By clicking "Send Inquiry", you agree to our terms of service and privacy policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;

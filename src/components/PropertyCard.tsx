import React from 'react';
import { motion } from 'motion/react';
import { BedDouble, Bath, Square, MapPin, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Property } from '../data';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all duration-500"
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-white text-xs font-bold rounded-full border border-white/10">
            {property.type}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-white group-hover:text-silver transition-colors">
            {property.title}
          </h3>
          <span className="text-lg font-bold text-white">{property.price}</span>
        </div>
        
        <div className="flex items-center gap-1 text-slate-400 text-sm mb-6">
          <MapPin size={14} />
          <span>{property.location}</span>
        </div>

        <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/5 mb-6">
          <div className="flex flex-col items-center gap-1">
            <BedDouble size={18} className="text-slate-300" />
            <span className="text-xs text-slate-400">{property.beds} Beds</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Bath size={18} className="text-slate-300" />
            <span className="text-xs text-slate-400">{property.baths} Baths</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Square size={18} className="text-slate-300" />
            <span className="text-xs text-slate-400">{property.sqft} sqft</span>
          </div>
        </div>

        <Link
          to={`/properties/${property.id}`}
          className="flex items-center justify-center gap-2 w-full py-3 bg-white text-navy-900 rounded-xl font-bold hover:bg-silver transition-all group/btn"
        >
          View Details
          <ArrowUpRight size={18} className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </Link>
      </div>
    </motion.div>
  );
};

export default PropertyCard;

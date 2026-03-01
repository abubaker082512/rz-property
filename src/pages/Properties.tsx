import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { PROPERTIES } from '../data';
import PropertyCard from '../components/PropertyCard';

const Properties = () => {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const types = ['All', 'Villa', 'Apartment', 'Penthouse', 'Mansion'];

  const filteredProperties = PROPERTIES.filter(p => {
    const matchesType = filter === 'All' || p.type === filter;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                         p.location.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Our Properties</h1>
          <p className="text-slate-400">Discover exclusive real estate opportunities in prime locations.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
            <input
              type="text"
              placeholder="Search by title or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-white/30 transition-all"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-6 py-4 rounded-2xl font-semibold transition-all whitespace-nowrap ${
                  filter === type 
                    ? 'bg-white text-navy-900' 
                    : 'bg-white/5 text-slate-400 border border-white/10 hover:border-white/30'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <button className="flex items-center justify-center gap-2 px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-slate-400 hover:text-white hover:border-white/30 transition-all">
            <SlidersHorizontal size={20} />
            <span>More Filters</span>
          </button>
        </div>

        {/* Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-slate-500 text-lg">No properties found matching your criteria.</p>
            <button 
              onClick={() => {setFilter('All'); setSearch('');}}
              className="mt-4 text-white underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Properties;

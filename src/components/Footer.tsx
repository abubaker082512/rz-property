import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white flex items-center justify-center rounded-lg">
              <span className="text-navy-900 font-bold text-xl">RZ</span>
            </div>
            <span className="text-white font-display font-bold text-xl tracking-wider">
              PROPERTY
            </span>
          </Link>
          <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
            Redefining luxury real estate with a commitment to excellence, integrity, and unparalleled market expertise.
          </p>
          <div className="flex gap-4">
            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white transition-all"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4">
            {['Home', 'Properties', 'About Us', 'Contact', 'Privacy Policy'].map((item) => (
              <li key={item}>
                <Link
                  to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '')}`}
                  className="text-slate-400 text-sm hover:text-white transition-colors"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-bold mb-6">Services</h4>
          <ul className="space-y-4">
            {['Property Sales', 'Luxury Rentals', 'Investment Consulting', 'Property Management', 'Market Analysis'].map((item) => (
              <li key={item}>
                <a href="#" className="text-slate-400 text-sm hover:text-white transition-colors">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-bold mb-6">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-slate-400 text-sm">
              <MapPin size={18} className="text-white shrink-0" />
              <span>123 Luxury Way, Downtown District,<br />Dubai, UAE</span>
            </li>
            <li className="flex items-center gap-3 text-slate-400 text-sm">
              <Phone size={18} className="text-white shrink-0" />
              <span>+971 4 123 4567</span>
            </li>
            <li className="flex items-center gap-3 text-slate-400 text-sm">
              <Mail size={18} className="text-white shrink-0" />
              <span>info@rzproperty.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-500 text-xs">
          © {new Date().getFullYear()} RZ Property. All rights reserved.
        </p>
        <p className="text-slate-500 text-xs">
          Designed for Excellence.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

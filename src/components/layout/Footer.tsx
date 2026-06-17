import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-black text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-black italic tracking-tighter uppercase leading-none">
              DIGITAL <span className="text-black bg-brand-yellow px-1.5 not-italic">UNIVERSE.</span>
            </Link>
            <p className="text-white/50 text-xs font-bold uppercase tracking-widest leading-loose max-w-xs">
              Pakistan's leading tech ecosystem for premium smart devices and high-performance infrastructure.
            </p>
            <div className="flex space-x-6">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="text-white/40 hover:text-brand-yellow transition-all transform hover:-translate-y-1">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] mb-8 text-brand-yellow">Shop</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-white/50">
              <li><Link to="/category/smart-watches" className="hover:text-white transition-colors">Smart Watches</Link></li>
              <li><Link to="/category/earbuds" className="hover:text-white transition-colors">Earbuds</Link></li>
              <li><Link to="/category/headphones" className="hover:text-white transition-colors">Headphones</Link></li>
              <li><Link to="/category/accessories" className="hover:text-white transition-colors">Accessories</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] mb-8 text-brand-yellow">Info</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-white/50">
              <li><Link to="/warranty" className="hover:text-white transition-colors">Warranty Info</Link></li>
              <li><Link to="/shipping" className="hover:text-white transition-colors">Shipping Info</Link></li>
              <li><Link to="/refund" className="hover:text-white transition-colors">Refund Policy</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] mb-8 text-brand-yellow">Contact</h4>
            <ul className="space-y-6 text-xs font-bold uppercase tracking-widest text-white/40">
              <li className="flex items-start space-x-4">
                <MapPin size={18} className="text-brand-yellow mt-1 flex-shrink-0" />
                <span className="leading-relaxed">Tech Market, Karachi, Pakistan</span>
              </li>
              <li className="flex items-center space-x-4">
                <Phone size={18} className="text-brand-yellow flex-shrink-0" />
                <span>+92 300 1234567</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[9px] font-black uppercase tracking-widest text-white/30">
          <p>© 2024 DIGITAL UNIVERSE. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center space-x-8 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

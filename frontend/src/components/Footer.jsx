import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Linkedin, Instagram } from 'lucide-react';
import { contactData } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 border-t border-gray-800">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-amber-500/20 blur-xl"></div>
              <h3 className="text-2xl font-bold text-white relative z-10">MAARIF</h3>
              <p className="text-amber-500 text-sm font-medium relative z-10">LIGHTING</p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Leading UAE lighting solutions provider, delivering innovation and excellence in every project.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-amber-600 hover:text-white transition-all duration-300"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-amber-600 hover:text-white transition-all duration-300"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-amber-600 hover:text-white transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Solutions', 'Projects', 'Brands', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`}
                    className="text-gray-400 hover:text-amber-500 transition-colors duration-300 text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-lg">Services</h4>
            <ul className="space-y-3">
              {['Indoor Lighting', 'Facade Lighting', 'Landscape Lighting', 'Industrial Lighting', 'Solar Solutions', 'Custom Design'].map((service) => (
                <li key={service}>
                  <Link
                    to="/solutions"
                    className="text-gray-400 hover:text-amber-500 transition-colors duration-300 text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-lg">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-amber-500 mt-1 flex-shrink-0" />
                <a
                  href={contactData.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-amber-500 transition-colors duration-300 text-sm"
                >
                  Al Zahraa Techno Centre, Al Raffa, Bur Dubai, UAE
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-amber-500 flex-shrink-0" />
                <a
                  href={`tel:${contactData.phone}`}
                  className="text-gray-400 hover:text-amber-500 transition-colors duration-300 text-sm"
                >
                  {contactData.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-amber-500 flex-shrink-0" />
                <a
                  href={`mailto:${contactData.email}`}
                  className="text-gray-400 hover:text-amber-500 transition-colors duration-300 text-sm"
                >
                  {contactData.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © {currentYear} Maarif Lighting. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link to="#" className="text-gray-500 hover:text-amber-500 transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link to="#" className="text-gray-500 hover:text-amber-500 transition-colors text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

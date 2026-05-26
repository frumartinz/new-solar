import React from 'react';
import { 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaWhatsapp, 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt,
  FaArrowRight
} from 'react-icons/fa';
import { MdCellTower } from 'react-icons/md';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Equipment', href: '#equipment' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    { name: 'Solar Energy Systems', href: '#services' },
    { name: 'Portable Water Solutions', href: '#services' },
    { name: 'Telecom Infrastructure', href: '#services' },
    { name: 'Technical Consulting', href: '#services' },
  ];

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          
          {/* Logo and Description Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/images/solar1.png"
                alt="iSystems54 - Intelligent Systems"
                className="h-16 object-contain"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              We design and deploy industrial-grade solar energy systems, 
              smart portable water solutions, and high-performance 
              telecommunication infrastructure across Africa.
            </p>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-400 transition-all hover:bg-lime-400 hover:text-black hover:-translate-y-1"
                aria-label="Facebook"
              >
                <FaFacebookF size={14} />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-400 transition-all hover:bg-lime-400 hover:text-black hover:-translate-y-1"
                aria-label="Twitter"
              >
                <FaTwitter size={14} />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-400 transition-all hover:bg-lime-400 hover:text-black hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn size={14} />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-400 transition-all hover:bg-lime-400 hover:text-black hover:-translate-y-1"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={14} />
              </a>
            </div>
          </div>

          {/* Quick Links Section */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-lime-400 transition-colors flex items-center gap-2 group"
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                  >
                    <FaArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-all" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Section */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href={service.href}
                    className="text-gray-400 text-sm hover:text-lime-400 transition-colors flex items-center gap-2 group"
                    onClick={(e) => handleSmoothScroll(e, service.href)}
                  >
                    <FaArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-all" />
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info Section */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaPhone className="text-lime-400 mt-0.5 flex-shrink-0" size={16} />
                <div>
                  <p className="text-gray-400 text-sm">Phone</p>
                  <a href="tel:+237695899491" className="text-white text-sm hover:text-lime-400 transition-colors">
                    +237 6 95 89 94 91
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-lime-400 mt-0.5 flex-shrink-0" size={16} />
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <a href="mailto:info@isystems54.com" className="text-white text-sm hover:text-lime-400 transition-colors break-all">
                    info@isystems54.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-lime-400 mt-0.5 flex-shrink-0" size={16} />
                <div>
                  <p className="text-gray-400 text-sm">Address</p>
                  <p className="text-white text-sm">Buea, Cameroon</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-white font-semibold text-lg mb-2">Stay Updated</h3>
              <p className="text-gray-400 text-sm">
                Subscribe to our newsletter for the latest projects and industry insights.
              </p>
            </div>
            <div>
              <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-lime-400 transition-colors"
                  required
                />
                <button 
                  type="submit"
                  className="px-6 py-3 bg-lime-400 text-black font-semibold rounded-lg transition-all hover:bg-lime-300 hover:-translate-y-1"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/50">
        <div className="mx-auto max-w-7xl px-6 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              &copy; {currentYear} iSystems54. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-500 text-xs hover:text-lime-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 text-xs hover:text-lime-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 text-xs hover:text-lime-400 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
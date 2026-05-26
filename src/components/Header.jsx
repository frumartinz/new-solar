import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update active link based on current path
  useEffect(() => {
    const path = location.pathname;
    if (path === '/' || path === '/home') {
      setActiveLink('home');
    } else if (path === '/services') {
      setActiveLink('services');
    } else if (path === '/projects') {
      setActiveLink('projects');
    } else if (path === '/equipment') {
      setActiveLink('equipment');
    } else if (path === '/contact') {
      setActiveLink('contact');
    }
  }, [location]);

  const navLinks = [
    { id: 'home', label: 'Home', href: '/', path: '/' },
    { id: 'services', label: 'Services', href: '/services', path: '/services' },
    { id: 'projects', label: 'Projects', href: '/projects', path: '/projects' },
    { id: 'equipment', label: 'Equipment', href: '/equipment', path: '/equipment' },
    { id: 'contact', label: 'Contact', href: '/contact', path: '/contact' },
  ];

  const handleLinkClick = (id, href) => {
    setActiveLink(id);
    setIsMenuOpen(false);
    navigate(href);
  };

  const handleGetQuote = () => {
    navigate('/contact');
    setActiveLink('contact');
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#1a1a1a] shadow-lg border-b border-[#A0E600]/20 py-2' 
          : 'bg-[#1a1a1a] py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo - Clicking takes you home */}
            <div 
              className="flex items-center cursor-pointer group -ml-4 sm:-ml-6 md:-ml-8"
              onClick={() => handleLinkClick('home', '/')}
            >
              <div className="relative">
                <img 
                  src="/images/solar1.png"
                  alt="iSystems54 - Intelligent Systems"
                  className={`transition-all duration-300 object-contain ${
                    isScrolled ? 'h-20 sm:h-24' : 'h-24 sm:h-28'
                  }`}
                  style={{
                    backgroundColor: 'transparent',
                  }}
                  onError={(e) => {
                    console.error('Logo failed to load. Check if file exists at: /images/solar1.png');
                    e.target.style.display = 'none';
                    const parent = e.target.parentElement;
                    if (parent && !parent.querySelector('.fallback-text')) {
                      const fallback = document.createElement('span');
                      fallback.className = `fallback-text text-white font-bold ${isScrolled ? 'text-2xl' : 'text-3xl'}`;
                      fallback.innerHTML = 'iSystems54<br/><span class="text-[#A0E600] text-sm">intelligent systems</span>';
                      parent.appendChild(fallback);
                    }
                  }}
                />
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative font-medium transition-colors duration-300 pb-1 group cursor-pointer ${
                    activeLink === link.id 
                      ? 'text-[#A0E600]' 
                      : 'text-white hover:text-[#A0E600]'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id, link.href);
                  }}
                >
                  {link.label}
                  {activeLink === link.id && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#A0E600] rounded-full"></span>
                  )}
                  <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-[#A0E600] rounded-full transition-all duration-300 ${
                    activeLink !== link.id && 'group-hover:w-full'
                  }`}></span>
                </a>
              ))}
              <button 
                className="bg-[#A0E600] text-black font-semibold px-6 py-2.5 rounded-full transition-all duration-300 hover:bg-[#b5ff05] hover:scale-105 hover:shadow-lg hover:shadow-[#A0E600]/30"
                onClick={handleGetQuote}
              >
                Get Quote
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white text-2xl p-2 transition-colors hover:text-[#A0E600]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`fixed top-0 right-0 h-full w-4/5 max-w-sm bg-[#1a1a1a] shadow-2xl transition-transform duration-300 ease-in-out z-40 ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="flex flex-col pt-24 pb-8 px-6 gap-4">
            {/* Mobile Logo - Clicking takes you home */}
            <div 
              className="mb-6 pb-4 border-b border-[#A0E600]/20 flex justify-start cursor-pointer"
              onClick={() => handleLinkClick('home', '/')}
            >
              <img 
                src="/images/solar1.png"
                alt="iSystems54"
                className="h-16 object-contain"
              />
            </div>
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`text-lg font-semibold py-3 px-4 rounded-lg transition-all duration-300 border-b-2 border-transparent cursor-pointer ${
                  activeLink === link.id 
                    ? 'text-[#A0E600] border-[#A0E600] pl-6' 
                    : 'text-white hover:text-[#A0E600] hover:pl-6'
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id, link.href);
                }}
              >
                {link.label}
              </a>
            ))}
            <button 
              className="bg-[#A0E600] text-black font-semibold py-3 px-4 rounded-lg mt-4 transition-all duration-300 hover:bg-[#b5ff05] hover:scale-105"
              onClick={handleGetQuote}
            >
              Get Quote
            </button>
          </div>
        </div>

        {/* Overlay */}
        {isMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-30 md:hidden"
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </header>

      {/* Spacer */}
      <div className="h-28 sm:h-32"></div>
    </>
  );
}
import React, { useEffect } from 'react';
import Header from '../components/Header';
import { 
  FaArrowRight, 
  FaSolarPanel, 
  FaWater, 
  FaShieldAlt, 
  FaTachometerAlt, 
  FaClock, 
  FaUsers, 
  FaChartLine,
  FaLeaf,
  FaGlobeAfrica,
  FaPlug,
  FaTint,
  FaWifi
} from 'react-icons/fa';
import { MdCellTower, MdEnergySavingsLeaf } from 'react-icons/md';
import { TbBattery3, TbDeviceAnalytics } from 'react-icons/tb';
import Footer from '../components/Footer';

export default function HomePage() {
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const href = e.target.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', handleAnchorClick);
    });

    return () => {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.removeEventListener('click', handleAnchorClick);
      });
    };
  }, []);

  const stats = [
    { icon: <FaSolarPanel />, value: "500+", label: "Solar Panels Installed" },
    { icon: <TbBattery3 />, value: "24/7", label: "Power Availability" },
    { icon: <FaWater />, value: "50K+", label: "Liters Purified Daily" },
    { icon: <MdCellTower />, value: "99.9%", label: "Network Uptime" },
  ];

  const solutions = [
    {
      icon: <FaSolarPanel />,
      title: "Solar Energy",
      description: "Hybrid power systems for uninterrupted electricity",
      color: "lime-400"
    },
    {
      icon: <FaWater />,
      title: "Clean Water",
      description: "Solar-powered purification and distribution",
      color: "blue-400"
    },
    {
      icon: <MdCellTower />,
      title: "Connectivity",
      description: "Reliable telecom infrastructure anywhere",
      color: "purple-400"
    }
  ];

  const features = [
    { icon: <FaShieldAlt />, title: "Quality Assured", description: "Premium equipment from leading manufacturers" },
    { icon: <FaTachometerAlt />, title: "Peak Performance", description: "Optimized for maximum efficiency" },
    { icon: <FaClock />, title: "24/7 Support", description: "Round-the-clock technical assistance" },
    { icon: <FaUsers />, title: "Expert Team", description: "Certified engineers with years of experience" },
    { icon: <TbDeviceAnalytics />, title: "Smart Monitoring", description: "Real-time performance tracking" },
    { icon: <FaChartLine />, title: "Scalable Solutions", description: "Grow your system as needed" },
  ];

  return (
    <div className="bg-[#0a0a0a]">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden" id="home">
        <div 
          className="absolute inset-0 bg-cover bg-center "
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2070&auto=format&fit=crop')"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/80 to-black/95" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-radial from-lime-400/5 via-transparent to-transparent" />
        
        <div className="relative z-10 flex min-h-screen items-center justify-center px-4 sm:px-6 lg:px-8 py-32">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-lime-400/30 bg-lime-400/10 px-5 py-2 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-400"></span>
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-400">
                Power • Water • Connectivity
              </span>
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
              Powering Africa's Future with <br />
              <span className="bg-gradient-to-r from-lime-400 to-green-400 bg-clip-text text-transparent">
                Smart Utility Infrastructure
              </span>
            </h1>
            
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
              iSystems54 delivers integrated solar energy, clean water, and telecommunication 
              solutions for businesses, communities, and institutions across Cameroon.
            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-5">
              {solutions.map((solution, index) => (
                <div key={index} className="group w-full max-w-[240px] rounded-xl border border-white/10 bg-black/40 backdrop-blur-sm p-5 text-center transition-all duration-300 hover:-translate-y-2 hover:border-lime-400/50 hover:bg-black/60 hover:shadow-xl hover:shadow-lime-400/10">
                  <div className="mb-3 flex justify-center text-3xl text-lime-400 transition-transform group-hover:scale-110">
                    {solution.icon}
                  </div>
                  <h3 className="mb-1 font-bold text-white">{solution.title}</h3>
                  <p className="text-xs text-gray-400">{solution.description}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button 
                className="group inline-flex items-center gap-2 rounded-full bg-lime-400 px-8 py-3 font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-lime-300 hover:shadow-lg hover:shadow-lime-400/50"
                onClick={() => {
                  const contactSection = document.querySelector('#contact');
                  if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Get Started 
                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button 
                className="rounded-full border border-white/30 px-8 py-3 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-lime-400 hover:text-lime-400 hover:bg-white/5"
                onClick={() => {
                  const servicesSection = document.querySelector('#services');
                  if (servicesSection) servicesSection.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full">
            <path fill="#0a0a0a" fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="mb-3 flex justify-center text-3xl text-lime-400 transition-transform group-hover:scale-110">
                  {stat.icon}
                </div>
                <div className="text-2xl md:text-3xl font-black text-white">{stat.value}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-lime-400/10 px-4 py-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-lime-400">Why Choose Us</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Built for Performance</h2>
            <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
              We combine technical expertise with premium equipment to deliver exceptional results
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:border-lime-400/30 hover:bg-white/[0.05] hover:-translate-y-1">
                <div className="text-xl text-lime-400">{feature.icon}</div>
                <div>
                  <h3 className="font-semibold text-white mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-500">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project Teaser */}
      <section className="py-20 bg-gradient-to-br from-lime-400/5 via-black to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-lime-400/10 px-4 py-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-lime-400">Featured Project</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                50kW Hybrid Solar System
              </h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Powering Tumi's BJ Complex - a multi-purpose facility featuring apartments, 
                supermarket, hotel, and snack bar in Cameroon.
              </p>
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-lime-400">50kW Capacity</span>
                <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-lime-400">55kWh Battery</span>
                <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-lime-400">70 Solar Panels</span>
              </div>
              <button 
                className="inline-flex items-center gap-2 text-lime-400 font-semibold hover:gap-3 transition-all"
                onClick={() => {
                  const projectsSection = document.querySelector('#projects');
                  if (projectsSection) projectsSection.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                View Project Details <FaArrowRight size={12} />
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-lime-400/20 to-transparent rounded-2xl blur-2xl"></div>
              <div className="relative bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 border border-white/10">
                <div className="flex justify-between items-center mb-4">
                  <FaSolarPanel className="text-3xl text-lime-400" />
                  <span className="text-xs text-lime-400 font-semibold">Active Installation</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Tumi's BJ Complex</h3>
                <p className="text-gray-500 text-sm">Complete hybrid solar power system installation underway</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MdEnergySavingsLeaf className="mx-auto mb-6 text-5xl text-lime-400" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Infrastructure?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Let's discuss your project requirements and find the perfect solution for your energy, water, and connectivity needs.
          </p>
          <button 
            className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-8 py-3 font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-lime-300 hover:shadow-lg hover:shadow-lime-400/30"
            onClick={() => {
              const contactSection = document.querySelector('#contact');
              if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Request a Consultation <FaArrowRight />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
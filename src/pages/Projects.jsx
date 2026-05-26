import React, { useEffect } from 'react';
import { 
  FaSolarPanel, 
  FaWater, 
  FaWifi, 
  FaCheckCircle, 
  FaArrowRight,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUsers,
  FaTrophy,
  FaEye
} from 'react-icons/fa';
import { MdCellTower, MdEnergySavingsLeaf } from 'react-icons/md';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Projects() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const projects = [
    {
      id: 1,
      title: "Tumi's BJ Complex",
      category: "Solar Energy",
      icon: <FaSolarPanel />,
      capacity: "50kW Hybrid System",
      location: "Buea, Cameroon",
      date: "2025",
      status: "Completed",
      description: "Complete hybrid solar power system installation for a multi-purpose facility featuring apartments, supermarket, hotel, and snack bar.",
      features: ["50kW Hybrid Inverter", "70 x 500W Solar Panels", "55kWh Lithium Battery", "24/7 Monitoring"],
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2070&auto=format&fit=crop",
      impact: "70% energy cost reduction"
    },
    {
      id: 2,
      title: "Rural Community Water Project",
      category: "Water Solutions",
      icon: <FaWater />,
      capacity: "10,000L/Day",
      location: "North Region, Cameroon",
      date: "2024",
      status: "Ongoing",
      description: "Solar-powered water purification and distribution system serving 10 remote communities with clean drinking water.",
      features: ["Solar Purification System", "10 Distribution Points", "Water Quality Lab", "Community Training"],
      image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?q=80&w=2070&auto=format&fit=crop",
      impact: "10,000+ people served"
    },
    {
      id: 3,
      title: "Northern Telecom Network",
      category: "Telecom Infrastructure",
      icon: <MdCellTower />,
      capacity: "5 Towers Network",
      location: "Northern Region, Cameroon",
      date: "2024",
      status: "Planning",
      description: "Solar-powered telecommunication network providing reliable connectivity to rural and remote areas.",
      features: ["5 Solar-Powered Towers", "Fiber Backbone", "Emergency Backup", "Remote Monitoring"],
      image: "https://images.unsplash.com/photo-1544198365-f5d60b6d8190?q=80&w=2070&auto=format&fit=crop",
      impact: "50km+ coverage radius"
    },
    {
      id: 4,
      title: "Green Hotel Resort",
      category: "Solar Energy",
      icon: <FaSolarPanel />,
      capacity: "100kW Hybrid System",
      location: "Limbé, Cameroon",
      date: "2024",
      status: "Completed",
      description: "Full-scale solar installation for a luxury beach resort, powering all hotel operations sustainably.",
      features: ["100kW Hybrid Inverter", "150 Solar Panels", "120kWh Battery Bank", "Smart Energy Management"],
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",
      impact: "100% renewable operations"
    },
    {
      id: 5,
      title: "Hospital Power Backup",
      category: "Solar Energy",
      icon: <FaSolarPanel />,
      capacity: "30kW Critical System",
      location: "Yaoundé, Cameroon",
      date: "2023",
      status: "Completed",
      description: "Reliable solar backup system for critical hospital equipment and operations.",
      features: ["30kW Inverter", "40 Solar Panels", "30kWh Battery", "Critical Load Priority"],
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
      impact: "24/7 critical power"
    },
    {
      id: 6,
      title: "School Connectivity Project",
      category: "Telecom Infrastructure",
      icon: <MdCellTower />,
      capacity: "Educational Network",
      location: "Bamenda, Cameroon",
      date: "2024",
      status: "Ongoing",
      description: "Providing internet connectivity and digital learning resources to rural schools.",
      features: ["Wi-Fi Network", "Digital Learning Lab", "Teacher Training", "Parent Portal"],
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2032&auto=format&fit=crop",
      impact: "5,000+ students connected"
    }
  ];

  const categories = ["All", "Solar Energy", "Water Solutions", "Telecom Infrastructure"];
  const [activeCategory, setActiveCategory] = React.useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  const stats = [
    { value: "50+", label: "Projects Completed", icon: <FaTrophy /> },
    { value: "100+", label: "Communities Served", icon: <FaUsers /> },
    { value: "500kW+", label: "Solar Installed", icon: <FaSolarPanel /> },
    { value: "50K+", label: "Lives Impacted", icon: <FaEye /> }
  ];

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <Header />
      
      {/* Hero Section with Background Image */}
      <section className="relative overflow-hidden pt-32 pb-20">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2070&auto=format&fit=crop')"
          }}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/85 to-black/95" />
        <div className="absolute inset-0 bg-gradient-radial from-lime-400/5 via-transparent to-transparent" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-lime-400/30 bg-lime-400/10 px-5 py-2 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-400"></span>
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-400">Our Portfolio</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            Featured <span className="text-lime-400">Projects</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Explore our successful installations and ongoing projects delivering 
            sustainable energy, clean water, and reliable connectivity across Cameroon.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-3xl text-lime-400 mb-3 group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <div className="text-2xl md:text-3xl font-black text-white">{stat.value}</div>
                <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-lime-400 text-black'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-lime-400'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:border-lime-400/30 hover:shadow-xl hover:shadow-lime-400/10"
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      project.status === 'Completed' 
                        ? 'bg-green-500/20 text-green-400'
                        : project.status === 'Ongoing'
                        ? 'bg-lime-400/20 text-lime-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute top-4 left-4">
                    <div className="text-2xl text-lime-400">{project.icon}</div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                    <FaCalendarAlt size={12} />
                    <span>{project.date}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                    <FaMapMarkerAlt size={12} />
                    <span>{project.location}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                  
                  <div className="mb-4">
                    <div className="text-lime-400 font-semibold text-sm mb-2">Key Features:</div>
                    <div className="flex flex-wrap gap-2">
                      {project.features.slice(0, 3).map((feature, idx) => (
                        <span key={idx} className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded-full">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="text-sm">
                      <span className="text-gray-500">Capacity: </span>
                      <span className="text-lime-400 font-semibold">{project.capacity}</span>
                    </div>
                    <button 
                      className="text-lime-400 hover:gap-2 transition-all group-hover:translate-x-1"
                      onClick={() => {
                        const contactSection = document.querySelector('#contact');
                        if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      <FaArrowRight />
                    </button>
                  </div>
                </div>

                {/* Impact Banner */}
                <div className="absolute bottom-0 left-0 right-0 bg-lime-400/10 backdrop-blur-sm p-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-center text-xs text-lime-400 font-semibold">
                    Impact: {project.impact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with Background */}
      <section className="relative py-24 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2072&auto=format&fit=crop')"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 to-black/90" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MdEnergySavingsLeaf className="mx-auto mb-6 text-5xl text-lime-400" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Have a Project in Mind?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Let's discuss your requirements and create a customized solution for your energy, water, or connectivity needs.
          </p>
          <button 
            className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-8 py-3 font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-lime-300 hover:shadow-lg hover:shadow-lime-400/30"
            onClick={() => {
              const contactSection = document.querySelector('#contact');
              if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Start Your Project <FaArrowRight />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
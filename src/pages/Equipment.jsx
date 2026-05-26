import React, { useState } from 'react';
import { 
  FaCheckCircle, 
  FaArrowRight,
  FaBolt,
  FaBatteryFull,
  FaPlug,
  FaShieldAlt,
  FaTachometerAlt,
  FaClock,
  FaTools,
  FaChartLine,
  FaFileAlt,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt
} from 'react-icons/fa';
import { MdCellTower, MdEnergySavingsLeaf, MdOutlineElectricalServices, MdSecurity } from 'react-icons/md';
import { TbSolarPanel, TbBattery3, TbDeviceAnalytics } from 'react-icons/tb';
import { FiCpu, FiWifi } from 'react-icons/fi';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Equipment() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Equipment" },
    { id: "inverters", name: "Inverters" },
    { id: "panels", name: "Solar Panels" },
    { id: "batteries", name: "Batteries" },
    { id: "accessories", name: "Accessories" },
    { id: "protection", name: "Protection" }
  ];

  // Equipment based on the system requirements document
  const equipment = [
    {
      id: 1,
      category: "inverters",
      name: "50kW HV Three-Phase Hybrid Inverter",
      brand: "Deye / Huawei / Solis or similar",
      description: "High-voltage three-phase hybrid inverter designed for commercial applications with grid-tie and off-grid capabilities. Provides seamless power management between solar, battery, and grid.",
      specs: [
        "Power Rating: 50kW",
        "Voltage: Three-Phase High Voltage",
        "Efficiency: Up to 98.5%",
        "MPPT Trackers: 4",
        "Protection: IP65 Rated",
        "Battery Ready: Yes"
      ],
      features: ["Smart Monitoring", "Parallel Operation", "Battery Ready", "Grid Export Control", "Remote Management"],
      icon: <MdOutlineElectricalServices />,
      reference: "Item #1 from System Requirements"
    },
    {
      id: 2,
      category: "panels",
      name: "500W Monocrystalline Solar Panels",
      brand: "Longi / Jinko / Trina or similar",
      description: "High-efficiency monocrystalline solar panels. 70 panels of 500W each for a total of 35kWp solar array capacity.",
      specs: [
        "Power Rating: 500W per panel",
        "Quantity: 70 Panels",
        "Total Capacity: 35kWp",
        "Efficiency: Up to 21.5%",
        "Cell Type: Monocrystalline PERC",
        "Warranty: 25 Years Performance"
      ],
      features: ["Half-Cut Technology", "PID Resistant", "Low LID", "High Durability", "Salt Mist Certified"],
      icon: <TbSolarPanel />,
      reference: "Item #2 from System Requirements"
    },
    {
      id: 3,
      category: "batteries",
      name: "55kWh HV Lithium Battery Bank",
      brand: "High Voltage Lithium Storage",
      description: "High-voltage lithium iron phosphate battery storage system providing 55kWh of usable energy storage for nighttime and backup power.",
      specs: [
        "Capacity: 55kWh",
        "Voltage: High Voltage (HV)",
        "Chemistry: LiFePO4",
        "Cycle Life: 6000+ cycles",
        "Depth of Discharge: 95%",
        "Safety: Built-in BMS"
      ],
      features: ["Modular Design", "Smart BMS", "Fire Safety Protection", "10 Year Warranty", "Remote Monitoring"],
      icon: <TbBattery3 />,
      reference: "Item #3 from System Requirements"
    },
    {
      id: 4,
      category: "accessories",
      name: "Solar Mounting Accessories",
      brand: "Premium Mounting Systems",
      description: "Complete mounting structure including rails, clamps, and hardware for secure solar panel installation on various roof types.",
      specs: [
        "Material: Anodized Aluminum / Galvanized Steel",
        "Included: Rails and Clamps",
        "Compatibility: All Panel Types",
        "Wind Rating: 150mph",
        "Corrosion Resistant: Yes"
      ],
      features: ["Quick Installation", "Adjustable Tilt", "Roof/Ground Mount", "Tool-Free Clamps", "10 Year Warranty"],
      icon: <FaTools />,
      reference: "Item #4 from System Requirements"
    },
    {
      id: 5,
      category: "protection",
      name: "AC/DC Protection Equipment",
      brand: "Schneider / ABB / Legrand or similar",
      description: "Complete protection suite including MCBs, breakers, surge protectors, isolators, and safety switches for the solar installation.",
      specs: [
        "Includes: MCBs, Breakers",
        "Surge Protection: Type 1+2",
        "DC Isolators: Rated",
        "AC Breakers: 3-Phase",
        "Enclosure: Weatherproof",
        "Safety Compliance: IEC Standards"
      ],
      features: ["Overload Protection", "Short Circuit Protection", "Surge Suppression", "Manual Isolators", "Thermal Protection"],
      icon: <FaShieldAlt />,
      reference: "Item #5 from System Requirements"
    },
    {
      id: 6,
      category: "accessories",
      name: "AC & PV (DC) Cables and Connectors",
      brand: "High-Quality Cables with MC4 Connectors",
      description: "Premium solar-grade cables and MC4 connectors for safe and efficient power transmission from panels to inverter and AC distribution.",
      specs: [
        "DC Cable: Solar PV Cable",
        "AC Cable: 3-Phase Power Cable",
        "Connectors: MC4 Compatible",
        "Voltage Rating: 1500V DC",
        "UV Resistant: Yes",
        "Fire Retardant: IEC Compliant"
      ],
      features: ["MC4 Connectors", "Low Resistance", "UV Protected", "Weather Resistant", "Easy Installation"],
      icon: <FaPlug />,
      reference: "Item #6 from System Requirements"
    }
  ];

  const filteredEquipment = selectedCategory === "all" 
    ? equipment 
    : equipment.filter(item => item.category === selectedCategory);

  const qualityFeatures = [
    { icon: <FaShieldAlt />, title: "Quality Assured", description: "We use reliable, durable and efficient equipment to ensure maximum performance and long-term value." },
    { icon: <FaTachometerAlt />, title: "Maximum Performance", description: "Optimized system design for peak efficiency and longevity." },
    { icon: <FaClock />, title: "Long Term Reliability", description: "All equipment selected for durability in African conditions." },
    { icon: <TbDeviceAnalytics />, title: "Smart Monitoring", description: "Real-time performance tracking and alerts." },
    { icon: <MdSecurity />, title: "Safety Certified", description: "All equipment meets international safety standards." },
    { icon: <FaChartLine />, title: "Best Value", description: "Equivalent or higher quality products may be supplied." }
  ];

  // Project reference from the document
  const projectReference = {
    to: "Mr. Tumis",
    site: "Tumi's BJ complex, apartment, snack, supermarket & hotel",
    ref: "ISYS54-SR-2025-042",
    date: "24th April 2025"
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 bg-gradient-to-br from-black via-[#0a0a0a] to-black">
        <div className="absolute inset-0 bg-gradient-radial from-lime-400/5 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-lime-400/30 bg-lime-400/10 px-5 py-2 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-400"></span>
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-400">System Requirements</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            Complete 50kW Hybrid <span className="text-lime-400">Solar Power System</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Professional-grade equipment for reliable, efficient, and durable solar installations. 
            Every component carefully selected for maximum performance and long-term value.
          </p>
        </div>
      </section>

      {/* Project Reference Card */}
      <section className="py-8 -mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-lime-400/20 p-6">
            <div className="flex flex-wrap justify-between items-start gap-4">
              <div>
                <div className="text-xs text-lime-400 font-semibold mb-1">SYSTEM REQUIREMENTS</div>
                <div className="text-sm text-gray-400">DATE: {projectReference.date} | REF: {projectReference.ref}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">PROJECT FOR</div>
                <div className="text-sm font-semibold text-white">{projectReference.to}</div>
                <div className="text-xs text-gray-500">{projectReference.site}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance Banner */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-lime-400/10 border border-lime-400/20 rounded-2xl p-6 text-center">
            <FaShieldAlt className="text-3xl text-lime-400 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-white mb-2">QUALITY ASSURED</h3>
            <p className="text-gray-400 max-w-3xl mx-auto">
              We use reliable, durable and efficient equipment to ensure maximum performance and long-term value.
            </p>
          </div>
        </div>
      </section>

      {/* Quality Features */}
      <section className="py-12 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Why Our Equipment Stands Out</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Every component meets strict quality standards for optimal performance
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {qualityFeatures.map((feature, index) => (
              <div key={index} className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:border-lime-400/30 hover:bg-white/[0.05] hover:-translate-y-1">
                <div className="text-2xl text-lime-400">{feature.icon}</div>
                <div>
                  <h3 className="font-semibold text-white mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-500">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-[#0a0a0a] sticky top-20 z-20 backdrop-blur-md bg-[#0a0a0a]/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-lime-400 text-black'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-lime-400'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Grid */}
      <section className="py-12 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEquipment.map((item) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:border-lime-400/30 hover:shadow-xl hover:shadow-lime-400/10"
              >
                {/* Header */}
                <div className="p-6 pb-0">
                  <div className="flex justify-between items-start mb-3">
                    <div className="text-3xl text-lime-400">{item.icon}</div>
                    <span className="text-xs text-gray-500">{item.reference}</span>
                  </div>
                  <div className="mb-2">
                    <span className="text-xs text-lime-400 font-semibold uppercase tracking-wider">
                      {categories.find(c => c.id === item.category)?.name}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 leading-tight">{item.name}</h3>
                  <p className="text-sm text-gray-400 mb-3">{item.brand}</p>
                  <p className="text-gray-500 text-sm mb-4">{item.description}</p>
                </div>
                
                {/* Specifications */}
                <div className="px-6 mb-4">
                  <div className="text-xs font-semibold text-gray-400 mb-2">Specifications:</div>
                  <div className="grid grid-cols-2 gap-2">
                    {item.specs.slice(0, 6).map((spec, idx) => (
                      <div key={idx} className="flex items-center gap-1 text-xs text-gray-500">
                        <FaCheckCircle size={10} className="text-lime-400 flex-shrink-0" />
                        <span className="truncate">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="px-6 mb-4">
                  <div className="flex flex-wrap gap-2">
                    {item.features.slice(0, 4).map((feature, idx) => (
                      <span key={idx} className="text-xs text-lime-400/80 bg-lime-400/10 px-2 py-1 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="px-6 pb-6">
                  <button 
                    className="w-full flex items-center justify-center gap-2 py-2 rounded-lg border border-lime-400 text-lime-400 font-semibold text-sm transition-all duration-300 hover:bg-lime-400 hover:text-black group-hover:gap-3"
                    onClick={() => {
                      const contactSection = document.querySelector('#contact');
                      if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Request Quote <FaArrowRight size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Note Section - Exact from document */}
          <div className="mt-12 p-6 rounded-xl border border-lime-400/20 bg-lime-400/5">
            <p className="text-gray-400 text-sm text-center">
              <strong className="text-lime-400">NOTE:</strong> All equipment brands are subject to availability. 
              Equivalent products of equal or higher quality may be supplied.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Need a Custom Quote?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Contact us for personalized equipment recommendations and pricing
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center justify-center gap-3 p-4 rounded-xl border border-white/10 bg-white/[0.02]">
              <FaPhone className="text-lime-400 text-xl" />
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-white font-semibold">+237 6 95 89 94 91</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 p-4 rounded-xl border border-white/10 bg-white/[0.02]">
              <FaEnvelope className="text-lime-400 text-xl" />
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-white font-semibold">info@isystems54.com</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 p-4 rounded-xl border border-white/10 bg-white/[0.02]">
              <FaMapMarkerAlt className="text-lime-400 text-xl" />
              <div>
                <p className="text-xs text-gray-500">Address</p>
                <p className="text-white font-semibold">Buea, Cameroon</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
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
            Ready to Power Your Facility?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Get a complete system quote for your solar installation project. Our team is ready to help.
          </p>
          <button 
            className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-8 py-3 font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-lime-300 hover:shadow-lg hover:shadow-lime-400/30"
            onClick={() => {
              const contactSection = document.querySelector('#contact');
              if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Request Complete System Quote <FaArrowRight />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
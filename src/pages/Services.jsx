import React, { useEffect } from 'react';
import { 
  FaSolarPanel, 
  FaWater, 
  FaWifi, 
  FaBolt, 
  FaTint, 
  FaSignal,
  FaCheckCircle,
  FaArrowRight,
  FaShieldAlt,
  FaChartLine,
  FaClock,
  FaUsers
} from 'react-icons/fa';
import { MdCellTower, MdEnergySavingsLeaf, MdOutlineWaterDrop } from 'react-icons/md';
import { TbBattery3, TbDeviceAnalytics } from 'react-icons/tb';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Services() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const mainServices = [
    {
      id: "solar",
      icon: <FaSolarPanel />,
      title: "Solar Energy Systems",
      subtitle: "Power Your World",
      description: "Industrial-grade hybrid solar solutions designed for maximum efficiency and reliability in African conditions.",
      features: [
        "50kW+ Commercial Solar Systems",
        "Three-Phase Hybrid Inverters",
        "High-Voltage Lithium Battery Banks",
        "Smart Energy Management Systems",
        "24/7 Remote Monitoring",
        "Grid-Tied & Off-Grid Capabilities"
      ],
      benefits: [
        { label: "Energy Savings", value: "Up to 70%" },
        { label: "System Lifespan", value: "25+ Years" },
        { label: "ROI Period", value: "3-5 Years" }
      ],
      color: "lime-400"
    },
    {
      id: "water",
      icon: <FaWater />,
      title: "Portable Water Solutions",
      subtitle: "Clean. Safe. Reliable.",
      description: "Solar-powered water purification and distribution systems that deliver clean, safe drinking water to communities and businesses.",
      features: [
        "Solar-Powered Water Purification",
        "Automated Water Kiosks",
        "Bottling & Packaging Systems",
        "Water Quality Testing Labs",
        "Emergency Water Delivery",
        "Remote Tank Monitoring"
      ],
      benefits: [
        { label: "Purification Capacity", value: "10,000L+/Day" },
        { label: "Water Quality", value: "WHO Standards" },
        { label: "Coverage Radius", value: "50km" }
      ],
      color: "blue-400"
    },
    {
      id: "telecom",
      icon: <MdCellTower />,
      title: "Telecom Infrastructure",
      subtitle: "Connect Everywhere",
      description: "High-performance telecommunication networks powered by renewable energy for reliable connectivity in remote areas.",
      features: [
        "Solar-Powered Cell Towers",
        "Rural Broadband Internet",
        "VoIP & Communication Systems",
        "IoT & SCADA Solutions",
        "Fiber Optic Networks",
        "Network Security & Backup"
      ],
      benefits: [
        { label: "Network Uptime", value: "99.9%" },
        { label: "Coverage Area", value: "100km+" },
        { label: "Response Time", value: "< 15min" }
      ],
      color: "purple-400"
    }
  ];

  const whyUs = [
    { icon: <FaShieldAlt />, title: "Quality Assured", description: "Premium equipment from leading global manufacturers" },
    { icon: <FaChartLine />, title: "Maximum Performance", description: "Systems optimized for peak efficiency and longevity" },
    { icon: <FaClock />, title: "24/7 Support", description: "Round-the-clock technical assistance and maintenance" },
    { icon: <FaUsers />, title: "Expert Team", description: "Certified engineers with years of field experience" },
    { icon: <TbDeviceAnalytics />, title: "Smart Monitoring", description: "Real-time performance tracking and alerts" },
    { icon: <TbBattery3 />, title: "Energy Storage", description: "Advanced battery solutions for uninterrupted power" }
  ];

  const processSteps = [
    { step: "01", title: "Consultation", description: "We assess your needs and site conditions" },
    { step: "02", title: "System Design", description: "Custom engineering for optimal performance" },
    { step: "03", title: "Installation", description: "Professional setup by certified technicians" },
    { step: "04", title: "Monitoring", description: "24/7 performance tracking and support" }
  ];

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-black pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-radial from-lime-400/5 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-lime-400/30 bg-lime-400/10 px-5 py-2 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-400"></span>
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-400">Our Services</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            Integrated Utility Solutions for <br />
            <span className="text-lime-400">Modern Africa</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            We deliver reliable, sustainable, and intelligent infrastructure solutions 
            that power businesses, provide clean water, and connect communities.
          </p>
        </div>
      </section>

      {/* Main Services Sections */}
      {mainServices.map((service, index) => (
        <section key={service.id} id={service.id} className={`py-20 ${index % 2 === 0 ? 'bg-black' : 'bg-[#0a0a0a]'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              {/* Content */}
              <div>
                <div className={`inline-flex items-center gap-2 rounded-full bg-${service.color}/10 px-4 py-1 mb-6`}>
                  <div className={`text-${service.color}`}>{service.icon}</div>
                  <span className={`text-xs font-semibold uppercase tracking-wider text-${service.color}`}>
                    {service.subtitle}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{service.title}</h2>
                <p className="text-gray-400 mb-6 leading-relaxed">{service.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <FaCheckCircle className={`text-${service.color} text-xs`} />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="text-center p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className={`text-lg font-bold text-${service.color}`}>{benefit.value}</div>
                      <div className="text-xs text-gray-500">{benefit.label}</div>
                    </div>
                  ))}
                </div>

                <button 
                  className="group inline-flex items-center gap-2 text-lime-400 font-semibold hover:gap-3 transition-all"
                  onClick={() => {
                    const contactSection = document.querySelector('#contact');
                    if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Request Quote <FaArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              {/* Visual Card */}
              <div className="relative">
                <div className={`absolute inset-0 bg-gradient-to-r from-${service.color}/20 to-transparent rounded-2xl blur-2xl`}></div>
                <div className={`relative bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 border border-${service.color}/20`}>
                  <div className={`text-5xl text-${service.color} mb-6`}>{service.icon}</div>
                  <h3 className="text-2xl font-bold text-white mb-4">Why Choose Our {service.title}?</h3>
                  <ul className="space-y-3">
                    {service.features.slice(0, 4).map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-gray-300 text-sm">
                        <FaCheckCircle className={`text-${service.color} text-xs flex-shrink-0`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Why Choose Us Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-lime-400/10 px-4 py-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-lime-400">Why iSystems54</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The iSystems54 Advantage</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We combine technical expertise with premium equipment to deliver exceptional results
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((item, index) => (
              <div key={index} className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-lime-400/30 hover:bg-white/[0.05] hover:-translate-y-1">
                <div className="text-2xl text-lime-400">{item.icon}</div>
                <div>
                  <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-lime-400/10 px-4 py-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-lime-400">How It Works</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Simple 4-Step Process</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              From consultation to installation, we make it easy to get started
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="mb-4 relative">
                  <div className="w-16 h-16 mx-auto rounded-full bg-lime-400/10 border border-lime-400/30 flex items-center justify-center text-2xl font-black text-lime-400 group-hover:scale-110 transition-transform">
                    {step.step}
                  </div>
                  {index < 3 && (
                    <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-0.5 bg-gradient-to-r from-lime-400/50 to-transparent"></div>
                  )}
                </div>
                <h3 className="font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-lime-400/5 via-black to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MdEnergySavingsLeaf className="mx-auto mb-6 text-5xl text-lime-400" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Contact our team today for a free consultation and customized solution for your needs.
          </p>
          <button 
            className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-8 py-3 font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-lime-300 hover:shadow-lg hover:shadow-lime-400/30"
            onClick={() => {
              const contactSection = document.querySelector('#contact');
              if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Request Consultation <FaArrowRight />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
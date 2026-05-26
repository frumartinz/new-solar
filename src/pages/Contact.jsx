import React, { useState } from 'react';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaWhatsapp,
  FaPaperPlane,
  FaCheckCircle,
  FaArrowRight
} from 'react-icons/fa';
import { MdEnergySavingsLeaf } from 'react-icons/md';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: "Phone",
      details: ["+237 6 95 89 94 91"],
      action: "tel:+237695899491",
      color: "lime-400"
    },
    {
      icon: <FaEnvelope />,
      title: "Email",
      details: ["info@isystems54.com"],
      action: "mailto:info@isystems54.com",
      color: "lime-400"
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Office Location",
      details: ["Buea, Cameroon"],
      action: null,
      color: "lime-400"
    },
    {
      icon: <FaClock />,
      title: "Business Hours",
      details: ["Monday - Friday: 8:00 AM - 6:00 PM", "Saturday: 9:00 AM - 2:00 PM", "Sunday: Closed"],
      action: null,
      color: "lime-400"
    }
  ];

  const services = [
    "Solar Energy Systems",
    "Portable Water Solutions",
    "Telecom Infrastructure",
    "Technical Consulting",
    "Maintenance & Support",
    "Equipment Supply"
  ];

  const socialLinks = [
    { icon: <FaFacebookF />, url: "#", label: "Facebook" },
    { icon: <FaTwitter />, url: "#", label: "Twitter" },
    { icon: <FaLinkedinIn />, url: "#", label: "LinkedIn" },
    { icon: <FaWhatsapp />, url: "https://wa.me/237695899491", label: "WhatsApp" }
  ];

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-radial from-lime-400/5 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-lime-400/30 bg-lime-400/10 px-5 py-2 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-400"></span>
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-400">Get In Touch</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            Let's Discuss Your <span className="text-lime-400">Project</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Ready to power your facility with solar energy, clean water, or reliable connectivity? 
            Contact our team for a free consultation and customized solution.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-white/10 p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:border-lime-400/30"
              >
                <div className={`text-3xl text-${info.color} mb-4 transition-transform group-hover:scale-110 inline-block`}>
                  {info.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-gray-400 text-sm">
                    {detail}
                  </p>
                ))}
                {info.action && (
                  <a
                    href={info.action}
                    className="inline-block mt-3 text-xs text-lime-400 hover:text-lime-300 transition-colors"
                  >
                    Contact →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-12 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-white/10 p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">Send Us a Message</h2>
                <p className="text-gray-400 text-sm">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </div>

              {isSubmitted && (
                <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center gap-3">
                  <FaCheckCircle className="text-green-500 text-xl" />
                  <p className="text-green-400 text-sm">Thank you! Your message has been sent successfully.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                      placeholder="+237 6XX XXX XXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Service Interested In *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                    >
                      <option value="">Select a service</option>
                      {services.map((service, idx) => (
                        <option key={idx} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors resize-none"
                    placeholder="Tell us about your project requirements..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group inline-flex items-center justify-center gap-2 rounded-full bg-lime-400 px-8 py-3 font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-lime-300 hover:shadow-lg hover:shadow-lime-400/30 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Message
                      <FaPaperPlane className="transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right Side - Map & Social */}
            <div className="space-y-8">
              {/* Map */}
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-white/10 p-6">
                <h3 className="text-xl font-bold text-white mb-4">Our Location</h3>
                <div className="rounded-xl overflow-hidden h-64">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15891.8763494516!2d9.273477!3d4.152753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10614c7e5a5b5b5b%3A0x5b5b5b5b5b5b5b5b!2sBuea%2C%20Cameroon!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="iSystems54 Location"
                    className="rounded-xl"
                  ></iframe>
                </div>
                <p className="text-gray-500 text-sm mt-4 text-center">
                  📍 Buea, Cameroon – Visit our office for in-person consultations
                </p>
              </div>

              {/* Social Links */}
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-white/10 p-6">
                <h3 className="text-xl font-bold text-white mb-4">Connect With Us</h3>
                <p className="text-gray-400 text-sm mb-6">
                  Follow us on social media for updates, project highlights, and industry news.
                </p>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-lime-400 transition-all duration-300 hover:bg-lime-400 hover:text-black hover:-translate-y-1"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Response */}
              <div className="bg-gradient-to-br from-lime-400/10 to-transparent rounded-2xl border border-lime-400/20 p-6 text-center">
                <MdEnergySavingsLeaf className="text-3xl text-lime-400 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white mb-2">Quick Response Guarantee</h3>
                <p className="text-gray-400 text-sm mb-4">
                  We respond to all inquiries within 24 hours. For urgent matters, please call us directly.
                </p>
                <a
                  href="tel:+237695899491"
                  className="inline-flex items-center gap-2 text-lime-400 font-semibold hover:gap-3 transition-all"
                >
                  Call Now <FaArrowRight size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-lime-400/10 px-4 py-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-lime-400">FAQ</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
            Common questions about our services and process
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <h3 className="font-bold text-white mb-2">How long does installation take?</h3>
              <p className="text-gray-500 text-sm">Typical installations take 1-3 weeks depending on system size and site complexity.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <h3 className="font-bold text-white mb-2">Do you offer maintenance services?</h3>
              <p className="text-gray-500 text-sm">Yes, we provide ongoing maintenance and 24/7 technical support for all installed systems.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <h3 className="font-bold text-white mb-2">What warranty do you provide?</h3>
              <p className="text-gray-500 text-sm">Equipment warranties vary from 5-25 years depending on the component. Workmanship is warrantied for 2 years.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <h3 className="font-bold text-white mb-2">Do you serve all of Cameroon?</h3>
              <p className="text-gray-500 text-sm">Yes, we provide services across Cameroon with dedicated teams for each region.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
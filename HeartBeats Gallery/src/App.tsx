/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gift, 
  Heart, 
  Phone, 
  Mail, 
  MapPin, 
  Star, 
  CheckCircle, 
  Menu, 
  X, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  ExternalLink,
  ShoppingBag,
  Clock,
  Award,
  Users
} from 'lucide-react';

// Color Palette
const colors = {
  primary: '#F63049',
  secondary: '#D02752',
  accent: '#8A244B',
  dark: '#111F35',
  light: '#FDF8F9',
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Products', href: '#products' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          {/* Logo Placeholder */}
          <div className="w-10 h-10 bg-gradient-to-br from-[#F63049] to-[#8A244B] rounded-full flex items-center justify-center text-white font-bold text-xl">
            H
          </div>
          <span className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-[#111F35]' : 'text-[#111F35]'}`}>
            Heartbeats <span className="text-[#F63049]">Gallery</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[#111F35] font-medium hover:text-[#F63049] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:9880188639"
            className="bg-[#F63049] text-white px-5 py-2 rounded-full font-semibold hover:bg-[#D02752] transition-all shadow-md hover:shadow-lg flex items-center gap-2"
          >
            <Phone size={18} />
            Call Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-[#111F35]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-3 text-base font-medium text-[#111F35] hover:text-[#F63049] hover:bg-gray-50 rounded-md"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="tel:9880188639"
                  className="block w-full text-center bg-[#F63049] text-white px-5 py-3 rounded-xl font-semibold"
                >
                  Call Now: 9880188639
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#FDF8F9]">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-[-10%] w-[40%] h-[40%] bg-[#F63049]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-[-5%] w-[30%] h-[30%] bg-[#8A244B]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 bg-[#F63049]/10 text-[#F63049] rounded-full text-sm font-bold mb-6 tracking-wide uppercase">
            Premium Gift Shop in Hubli
          </span>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-[#111F35] leading-tight mb-6">
            Making Every <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F63049] to-[#8A244B]">
              Moment Special
            </span>
          </h1>
          <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
            Discover a world of unique, creative, and personalized gifts curated with love. From greeting cards to handmade treasures, we help you express what words cannot.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#products"
              className="px-8 py-4 bg-[#F63049] text-white rounded-xl font-bold text-lg hover:bg-[#D02752] transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
            >
              Shop Now
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#gallery"
              className="px-8 py-4 bg-white text-[#111F35] border-2 border-gray-100 rounded-xl font-bold text-lg hover:border-[#F63049]/20 transition-all flex items-center justify-center gap-2"
            >
              View Collection
            </a>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                  <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
            <div className="text-sm">
              <div className="flex text-yellow-400 mb-0.5">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-gray-500 font-medium">Trusted by 5,000+ Happy Customers</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] md:aspect-square">
            <img 
              src="https://picsum.photos/seed/gift-hero/800/800" 
              alt="Heartbeats Gallery Gifts" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111F35]/40 to-transparent" />
          </div>
          
          {/* Floating Badge */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-[#F63049]/10 rounded-full flex items-center justify-center text-[#F63049]">
              <Heart fill="currentColor" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Spreading Joy</p>
              <p className="text-[#111F35] font-bold text-lg">Since 1993</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const SectionWrapper = ({ children, id, className = "" }: { children: React.ReactNode, id?: string, className?: string }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.section>
);

const About = () => {
  return (
    <SectionWrapper id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 md:order-1"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://picsum.photos/seed/about1/400/500" alt="About" className="rounded-2xl shadow-lg w-full hover:scale-[1.02] transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="bg-[#8A244B] p-6 rounded-2xl text-white">
                  <p className="text-4xl font-bold mb-1">30+</p>
                  <p className="text-sm opacity-80">Years of Excellence</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-[#F63049] p-6 rounded-2xl text-white">
                  <p className="text-4xl font-bold mb-1">10k+</p>
                  <p className="text-sm opacity-80">Gifts Delivered</p>
                </div>
                <img src="https://picsum.photos/seed/about2/400/500" alt="About" className="rounded-2xl shadow-lg w-full hover:scale-[1.02] transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="order-1 md:order-2"
          >
            <span className="text-[#F63049] font-bold tracking-widest uppercase text-sm">Our Story</span>
            <h2 className="text-4xl font-extrabold text-[#111F35] mt-4 mb-8">Passion for Gifting Since 1993</h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Heartbeats Gallery was born from a simple belief: that every gift tells a story. Since 1993, we have been Hubli's destination for those who seek to make their loved ones feel truly special.
            </p>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              Our mission is to create memorable moments through unique, high-quality gifts that resonate with the heart. We focus on quality, creativity, and ultimate customer satisfaction in everything we do.
            </p>
            
            <div className="space-y-6">
              {[
                { title: 'Our Mission', desc: 'To create memorable moments through unique gifts.', icon: <Star className="text-[#F63049]" /> },
                { title: 'Quality First', desc: 'We only use premium materials for our handmade collections.', icon: <Award className="text-[#F63049]" /> },
                { title: 'Customer Satisfaction', desc: 'Your joy is our success. We go the extra mile for you.', icon: <Users className="text-[#F63049]" /> }
              ].map((item, idx) => (
                <motion.div 
                  key={idx} 
                  whileHover={{ x: 10 }}
                  className="flex gap-4 transition-all"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-[#F63049]/5 rounded-xl flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#111F35] text-lg">{item.title}</h4>
                    <p className="text-gray-500">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

const Gallery = () => {
  const categories = ['All', 'Greeting Cards', 'Gifts', 'Frames', 'Mugs', 'Teddy'];
  const [activeTab, setActiveTab] = useState('All');

  // Placeholder items for gallery
  const galleryItems = [
    { id: 1, category: 'Greeting Cards', title: 'Handmade Love Card' },
    { id: 2, category: 'Gifts', title: 'Personalized Gift Box' },
    { id: 3, category: 'Frames', title: 'Vintage Photo Frame' },
    { id: 4, category: 'Mugs', title: 'Custom Ceramic Mug' },
    { id: 5, category: 'Teddy', title: 'Giant Plush Teddy' },
    { id: 6, category: 'Gifts', title: 'Corporate Gift Hamper' },
    { id: 7, category: 'Frames', title: 'Family Tree Frame' },
    { id: 8, category: 'Greeting Cards', title: 'Birthday Pop-up Card' },
  ];

  const filteredItems = activeTab === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeTab);

  return (
    <SectionWrapper id="gallery" className="py-24 bg-[#FDF8F9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-[#F63049] font-bold tracking-widest uppercase text-sm">Visual Showcase</span>
        <h2 className="text-4xl font-extrabold text-[#111F35] mt-4 mb-12">Our Beautiful Collection</h2>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2.5 rounded-full font-bold transition-all duration-300 ${activeTab === cat ? 'bg-[#F63049] text-white shadow-lg scale-105' : 'bg-white text-gray-500 hover:bg-gray-100'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, ease: "backOut" }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500"
              >
                <div className="aspect-square bg-gray-100 overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center text-gray-300 italic group-hover:scale-110 transition-transform duration-700">
                    <Gift size={48} strokeWidth={1} />
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#111F35]/90 via-[#111F35]/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 text-left transform translate-y-4 group-hover:translate-y-0">
                  <span className="text-[#F63049] text-xs font-bold uppercase tracking-wider mb-1">{item.category}</span>
                  <h4 className="text-white font-bold text-lg">{item.title}</h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
};

const Products = () => {
  const productCategories = [
    {
      title: 'Handmade Gifts',
      desc: 'Crafted with precision and love, our handmade collection is truly one-of-a-kind.',
      image: 'https://picsum.photos/seed/handmade/600/400',
      features: ['Custom Designs', 'Eco-friendly', 'Unique Art']
    },
    {
      title: 'Corporate Gifts',
      desc: 'Professional and elegant gifting solutions for your employees and clients.',
      image: 'https://picsum.photos/seed/corporate/600/400',
      features: ['Branding Options', 'Bulk Orders', 'Premium Packaging']
    },
    {
      title: 'Festival Gifts',
      desc: 'Celebrate every tradition with our specially curated festival hampers.',
      image: 'https://picsum.photos/seed/festival/600/400',
      features: ['Seasonal Themes', 'Traditional Touch', 'Gift Combos']
    },
    {
      title: 'Occasion-based Gifts',
      desc: 'Perfect gifts for Birthdays, Anniversaries, Weddings, and more.',
      image: 'https://picsum.photos/seed/occasion/600/400',
      features: ['Personalized', 'Wide Variety', 'Express Delivery']
    }
  ];

  return (
    <SectionWrapper id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#F63049] font-bold tracking-widest uppercase text-sm">Our Services</span>
          <h2 className="text-4xl font-extrabold text-[#111F35] mt-4">Gift Categories</h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Explore our wide range of categories designed to cater to every emotion and celebration.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {productCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="bg-[#FDF8F9] rounded-3xl overflow-hidden flex flex-col lg:flex-row shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="lg:w-2/5 h-64 lg:h-auto overflow-hidden">
                <img src={cat.image} alt={cat.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              </div>
              <div className="lg:w-3/5 p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-[#111F35] mb-3">{cat.title}</h3>
                  <p className="text-gray-600 mb-6">{cat.desc}</p>
                  <ul className="space-y-2 mb-8">
                    {cat.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                        <CheckCircle size={16} className="text-[#F63049]" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex gap-3">
                  <a href="tel:9880188639" className="flex-1 bg-[#F63049] text-white py-3 rounded-xl font-bold text-center hover:bg-[#D02752] transition-colors shadow-md hover:shadow-lg">
                    Enquire Now
                  </a>
                  <a href="#contact" className="flex-1 border-2 border-[#F63049]/20 text-[#111F35] py-3 rounded-xl font-bold text-center hover:bg-white transition-colors">
                    Visit Now
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const WhyChooseUs = () => {
  const reasons = [
    {
      title: 'Unique Collections',
      desc: 'We pride ourselves on offering gifts that you won\'t find anywhere else.',
      icon: <Star className="w-8 h-8" />
    },
    {
      title: 'Premium Quality',
      desc: 'Every product is handpicked and checked for the highest quality standards.',
      icon: <Award className="w-8 h-8" />
    },
    {
      title: 'Excellent Support',
      desc: 'Our friendly staff is always here to help you find the perfect gift.',
      icon: <Users className="w-8 h-8" />
    },
    {
      title: '30 Years Experience',
      desc: 'Trusted by generations since 1993 for all their gifting needs.',
      icon: <Clock className="w-8 h-8" />
    }
  ];

  return (
    <section className="py-24 bg-[#111F35] text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#F63049]/10 rounded-full blur-3xl -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#8A244B]/10 rounded-full blur-3xl -ml-32 -mb-32" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#F63049] font-bold tracking-widest uppercase text-sm">Why Heartbeats?</span>
          <h2 className="text-4xl font-extrabold mt-4">What Makes Us Special</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-all"
            >
              <div className="w-16 h-16 bg-[#F63049] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-[#F63049]/20">
                {reason.icon}
              </div>
              <h4 className="text-xl font-bold mb-3">{reason.title}</h4>
              <p className="text-gray-400 leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <SectionWrapper id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#F63049] font-bold tracking-widest uppercase text-sm">Get In Touch</span>
            <h2 className="text-4xl font-extrabold text-[#111F35] mt-4 mb-8">Visit Our Gallery</h2>
            <p className="text-gray-600 text-lg mb-12 leading-relaxed">
              We'd love to see you at our store. Come explore our full collection in person and let us help you find the perfect gift.
            </p>

            <div className="space-y-8">
              {[
                { icon: <MapPin size={28} />, title: 'Our Location', content: 'Heartbeats Gallery, Hubli, Karnataka, India' },
                { icon: <Phone size={28} />, title: 'Call Us', content: '+91 9880188639', sub: '+91 836 1234567 (Dummy)' },
                { icon: <Mail size={28} />, title: 'Email Us', content: 'info@heartbeatsgallery.com', sub: 'support@heartbeatsgallery.com' }
              ].map((item, idx) => (
                <motion.div 
                  key={idx} 
                  whileHover={{ x: 10 }}
                  className="flex gap-6 transition-all"
                >
                  <div className="w-14 h-14 bg-[#F63049]/5 rounded-2xl flex items-center justify-center text-[#F63049] flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#111F35] text-xl mb-1">{item.title}</h4>
                    <p className="text-gray-500">{item.content}</p>
                    {item.sub && <p className="text-gray-500">{item.sub}</p>}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <a href="tel:9880188639" className="flex-1 bg-[#F63049] text-white py-4 rounded-2xl font-bold text-center hover:bg-[#D02752] transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                <Phone size={20} />
                Call Now
              </a>
              <a 
                href="https://maps.app.goo.gl/UyeB374qJz5ZJvhGA" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 border-2 border-gray-100 text-[#111F35] py-4 rounded-2xl font-bold text-center hover:border-[#F63049]/20 transition-all flex items-center justify-center gap-2"
              >
                <ExternalLink size={20} />
                Get Directions
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[500px] lg:h-auto rounded-3xl overflow-hidden shadow-2xl border-8 border-white"
          >
            {/* Google Map Embed Placeholder */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d123064.4449767794!2d75.0601323!3d15.3647083!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d72f00000001%3A0x1234567890abcdef!2sHubli%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Heartbeats Gallery Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#FDF8F9] pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#F63049] to-[#8A244B] rounded-full flex items-center justify-center text-white font-bold text-xl">
                H
              </div>
              <span className="text-2xl font-bold tracking-tight text-[#111F35]">
                Heartbeats <span className="text-[#F63049]">Gallery</span>
              </span>
            </div>
            <p className="text-gray-500 max-w-sm mb-8 leading-relaxed">
              Hubli's premier gift destination since 1993. We specialize in creating unique moments through our curated collection of gifts and handmade treasures.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#111F35] hover:bg-[#F63049] hover:text-white transition-all shadow-sm">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-[#111F35] text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Gallery', 'Products', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-gray-500 hover:text-[#F63049] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#111F35] text-lg mb-6">Business Hours</h4>
            <ul className="space-y-4 text-gray-500">
              <li className="flex justify-between">
                <span>Mon - Sat:</span>
                <span className="font-medium text-[#111F35]">10:00 AM - 9:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span className="font-medium text-[#111F35]">11:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Heartbeats Gallery. All rights reserved. | Located in Hubli, Karnataka.
          </p>
        </div>
      </div>
    </footer>
  );
};

const FloatingCallButton = () => {
  return (
    <motion.a
      href="tel:9880188639"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 w-16 h-16 bg-[#F63049] text-white rounded-full flex items-center justify-center shadow-2xl z-50 md:hidden"
    >
      <Phone size={28} />
    </motion.a>
  );
};

export default function App() {
  return (
    <div className="font-sans text-[#111F35] selection:bg-[#F63049]/20 selection:text-[#F63049]">
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <Products />
      <WhyChooseUs />
      <Contact />
      <Footer />
      <FloatingCallButton />
    </div>
  );
}

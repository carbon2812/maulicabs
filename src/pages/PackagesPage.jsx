import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaRupeeSign, FaClock, FaStar, FaPhone, FaWhatsapp, FaEnvelope, FaCalendarAlt, FaRoute, FaCar, FaUsers } from 'react-icons/fa';
import ParticleBackground from '../components/ParticleBackground';
import packages from '../data/packages';

function PackagesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Ensure packages is defined and is an array
  const packagesArray = Array.isArray(packages) ? packages : [];

  const filteredPackages = packagesArray.filter(pkg => {
    if (!pkg) return false;
    
    const name = pkg.name || '';
    const description = pkg.description || '';
    const category = pkg.category || '';
    
    const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || category.toLowerCase() === selectedCategory.toLowerCase();
    
    return matchesSearch && matchesCategory;
  });

  const categories = [
    { id: 'all', name: 'All Packages', icon: <FaMapMarkerAlt /> },
    { id: 'char dham', name: 'Char Dham', icon: <FaMapMarkerAlt /> },
    { id: 'sikh gurdwara', name: 'Sikh Gurdwara', icon: <FaMapMarkerAlt /> },
    { id: 'hindu pilgrimage', name: 'Hindu Pilgrimage', icon: <FaMapMarkerAlt /> },
    { id: 'hindu temple', name: 'Hindu Temple', icon: <FaMapMarkerAlt /> },
    { id: 'historic temple', name: 'Historic Temple', icon: <FaMapMarkerAlt /> },
    { id: 'rock-cut temple', name: 'Rock-cut Temple', icon: <FaMapMarkerAlt /> }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 relative overflow-hidden">
      <ParticleBackground />
      
      <motion.div 
        className="relative z-10 container mx-auto px-4 py-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Hero Section */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-600 mb-4"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            Our Premium Packages
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Discover amazing pilgrimage destinations and spiritual journeys across India
          </motion.p>
        </motion.div>

        {/* Search and Filter Section */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <input
                type="text"
                placeholder="Search packages..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 transition-colors"
              />
              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <motion.button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white'
                        : 'bg-white/20 text-gray-300 hover:bg-white/30'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="flex items-center gap-2">
                      {category.icon}
                      {category.name}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>


        {/* Rules and Guidelines */}
        <motion.div variants={itemVariants} className="mb-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-center text-orange-400 mb-6">Rules & Guidelines</h2>
            <div className="grid md:grid-cols-2 gap-4 text-gray-300">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <FaClock className="text-orange-400 mt-1" />
                  <div>
                    <h4 className="font-semibold">Operating Hours</h4>
                    <p className="text-sm">6:00 AM to 10:00 PM daily</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaRoute className="text-orange-400 mt-1" />
                  <div>
                    <h4 className="font-semibold">Distance Limit</h4>
                    <p className="text-sm">300 km per day</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaRupeeSign className="text-orange-400 mt-1" />
                  <div>
                    <h4 className="font-semibold">Extra Charges</h4>
                    <p className="text-sm">Night charges after 10:00 PM</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <FaCar className="text-orange-400 mt-1" />
                  <div>
                    <h4 className="font-semibold">Additional Fees</h4>
                    <p className="text-sm">Toll, parking, interstate taxes extra</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaUsers className="text-orange-400 mt-1" />
                  <div>
                    <h4 className="font-semibold">Driver Allowance</h4>
                    <p className="text-sm">Charged separately</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaRupeeSign className="text-orange-400 mt-1" />
                  <div>
                    <h4 className="font-semibold">Fuel Prices</h4>
                    <p className="text-sm">Subject to change based on market rates</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div variants={itemVariants} className="text-center">
          <h2 className="text-3xl font-bold text-orange-400 mb-4">Ready to Book?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Choose your perfect vehicle and book your journey with transparent pricing
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <motion.button
              className="px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-pink-600 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Book Now
            </motion.button>
            <motion.button
              className="px-8 py-3 border border-orange-500 text-orange-500 rounded-xl hover:bg-orange-500/20 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Custom Quote
            </motion.button>
          </div>

          {/* Contact Methods */}
          <div className="flex justify-center gap-6">
            <motion.a
              href="tel:+919876543210"
              className="flex items-center gap-2 text-gray-300 hover:text-orange-400 transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              <FaPhone /> Call Now
            </motion.a>
            <motion.a
              href="https://wa.me/919876543210"
              className="flex items-center gap-2 text-gray-300 hover:text-green-400 transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              <FaWhatsapp /> WhatsApp
            </motion.a>
            <motion.a
              href="mailto:bookings@maulicabs.com"
              className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              <FaEnvelope /> Email
            </motion.a>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default PackagesPage;

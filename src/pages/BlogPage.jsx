import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaUser, FaTag, FaClock, FaSearch } from 'react-icons/fa';
import ParticleBackground from '../components/ParticleBackground';

function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const blogPosts = [
    {
      id: 1,
      title: "Travel Tips for Maharashtra",
      excerpt: "Discover the best places to visit and how to travel safely across Maharashtra's diverse landscapes. From Mumbai's bustling streets to Pune's serene hills.",
      content: "Maharashtra offers incredible diversity for travelers. Start your journey in Mumbai with its iconic Gateway of India, then head to Pune for historical sites. Don't miss the hill stations like Lonavala and Mahabaleshwar for breathtaking views. Always carry water, wear comfortable shoes, and book accommodations in advance during peak seasons.",
      author: "Mauli Cabs Team",
      date: "2024-01-15",
      category: "Travel Tips",
      readTime: "5 min read",
      image: "/api/placeholder/400/250"
    },
    {
      id: 2,
      title: "Safety Guidelines for Road Trips",
      excerpt: "Important safety tips for your journey with us. Stay safe and enjoy your trip with these essential guidelines.",
      content: "Safety is our top priority. Always wear seatbelts, follow speed limits, and take breaks every 2 hours. Keep emergency contacts handy and share your location with family. Our drivers are trained professionals who prioritize your safety above all else.",
      author: "Safety Team",
      date: "2024-01-10",
      category: "Safety",
      readTime: "3 min read",
      image: "/api/placeholder/400/250"
    },
    {
      id: 3,
      title: "Best Routes for Pilgrimage Tours",
      excerpt: "Explore the most scenic and efficient routes for your spiritual journey across India's sacred destinations.",
      content: "Planning a pilgrimage tour? We've mapped out the best routes connecting major temples and spiritual sites. From Shirdi to Tirupati, our optimized routes save time while ensuring you don't miss any important stops along the way.",
      author: "Route Planning Team",
      date: "2024-01-05",
      category: "Routes",
      readTime: "7 min read",
      image: "/api/placeholder/400/250"
    },
    {
      id: 4,
      title: "Monsoon Travel Guide",
      excerpt: "Essential tips for traveling during Maharashtra's monsoon season. Stay safe and enjoy the rains!",
      content: "Monsoon season brings lush green landscapes but also travel challenges. Pack rain gear, check weather updates, and choose vehicles with good ground clearance. Our fleet is monsoon-ready with proper maintenance and safety features.",
      author: "Weather Team",
      date: "2024-01-20",
      category: "Seasonal",
      readTime: "4 min read",
      image: "/api/placeholder/400/250"
    },
    {
      id: 5,
      title: "Family Travel Made Easy",
      excerpt: "Tips for stress-free family travel with children and elderly members. Make memories without the hassle.",
      content: "Traveling with family requires extra planning. Choose spacious vehicles, pack entertainment for kids, plan frequent stops, and carry snacks. Our family-friendly vehicles ensure comfort for all age groups.",
      author: "Family Travel Expert",
      date: "2024-01-18",
      category: "Family Travel",
      readTime: "6 min read",
      image: "/api/placeholder/400/250"
    },
    {
      id: 6,
      title: "Budget Travel Hacks",
      excerpt: "Smart ways to save money on your cab bookings and travel expenses without compromising on comfort.",
      content: "Save money on travel by booking in advance, traveling during off-peak hours, and choosing the right vehicle for your needs. Our transparent pricing ensures no hidden charges, and loyalty programs offer additional savings.",
      author: "Budget Expert",
      date: "2024-01-12",
      category: "Budget",
      readTime: "4 min read",
      image: "/api/placeholder/400/250"
    }
  ];

  const categories = ['all', 'Travel Tips', 'Safety', 'Routes', 'Seasonal', 'Family Travel', 'Budget'];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
        {/* Header Section */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-600 mb-4"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            Travel Blog
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-300 max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Discover travel tips, safety guides, and route recommendations for your perfect journey
          </motion.p>
        </motion.div>

        {/* Search and Filter Section */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="relative flex-1">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search blog posts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 transition-colors"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <motion.button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                      selectedCategory === category
                        ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white'
                        : 'bg-white/20 text-gray-300 hover:bg-white/30'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {category}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Blog Posts Grid */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <motion.article
              key={post.id}
              className="bg-white/10 backdrop-blur-lg rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="h-48 bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                <FaCalendarAlt className="w-16 h-16 text-white opacity-50" />
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                  <FaTag className="w-4 h-4" />
                  <span>{post.category}</span>
                  <span className="mx-2">•</span>
                  <FaClock className="w-4 h-4" />
                  <span>{post.readTime}</span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 hover:text-orange-400 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-gray-300 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FaUser className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-400">{post.author}</span>
                  </div>
                  <span className="text-sm text-gray-400">{post.date}</span>
                </div>
                
                <motion.button
                  className="mt-4 w-full py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold rounded-lg hover:from-orange-600 hover:to-pink-600 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Read More
                </motion.button>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Newsletter Section */}
        <motion.div variants={itemVariants} className="mt-16">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
            <p className="text-gray-300 mb-6">Get the latest travel tips and offers delivered to your inbox</p>
            <div className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 transition-colors"
              />
              <motion.button
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-pink-600 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default BlogPage;

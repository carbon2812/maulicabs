import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AiOutlineRobot } from 'react-icons/ai';
import { useAuth } from '../contexts/AuthContext';
import LanguageSwitcher from './LanguageSwitcher';

const RoleBasedNavigation = ({ currentLang, setLanguage, onOpenChat }) => {
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, toggleMobileMenu] = useState(false);

  const getNavigationLinks = () => {
    const baseLinks = [
      { to: "/", label: "Home" },
      { to: "/about", label: "About" },
      { to: "/services", label: "Services" },
      { to: "/fleet", label: "Fleet" },
      { to: "/packages", label: "Packages" },
      { to: "/booking", label: "Book Now" },
      { to: "/contact", label: "Contact" },
    ];

    const destinationLinks = [
      { to: "/hill-stations", label: "Hill Stations" },
      { to: "/beaches", label: "Beaches" },
      { to: "/historical-forts", label: "Historical Forts" },
      { to: "/wildlife-sanctuaries", label: "Wildlife" },
      { to: "/natural-wonders", label: "Natural Wonders" },
      { to: "/adventure-trekking", label: "Adventure" },
      { to: "/pilgrimage-religious-sites", label: "Pilgrimage" },
      { to: "/caves-archaeological-sites", label: "Caves & Archaeology" },
    ];

    const utilityLinks = [
      { to: "/gallery", label: "Gallery" },
      { to: "/reviews", label: "Reviews" },
      { to: "/blog", label: "Blog" },
      { to: "/network", label: "Network" },
      { to: "/holiday", label: "Holiday Packages" },
    ];

    let allLinks = [...baseLinks];

    // Add destination links for better discoverability
    if (user?.role === 'admin') {
      allLinks = [
        ...baseLinks,
        { to: "/admin-dashboard", label: "Admin Dashboard" },
        { to: "/admin-drivers", label: "Manage Drivers" },
        { to: "/admin-vehicles", label: "Manage Vehicles" },
        { to: "/admin-bookings", label: "Manage Bookings" },
        { to: "/admin-reports", label: "Reports" },
      ];
    } else if (user?.role === 'customer') {
      allLinks = [
        ...baseLinks,
        { to: "/customer-dashboard", label: "My Dashboard" },
      ];
    } else {
      // For non-logged in users, show destinations
      allLinks = [
        ...baseLinks,
        ...destinationLinks.slice(0, 4), // Show top 4 destinations
        ...utilityLinks.slice(0, 3), // Show gallery, reviews, and blog
      ];
    }

    return allLinks;
  };

  const navigationLinks = getNavigationLinks();

  const renderNavLinks = (isMobile = false) => {
    return navigationLinks.map((link) => (
      <motion.div
        key={link.to}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
      >
        <NavLink
          to={link.to}
          className={({ isActive }) =>
            `${isMobile ? 'block px-4 py-2' : 'px-3 py-2'} rounded-md text-sm font-medium transition-colors duration-200 ${
              isActive
                ? 'bg-orange-100 text-orange-600'
                : 'text-gray-700 hover:bg-gray-100 hover:text-orange-600'
            } focus:outline-none focus:ring-2 focus:ring-orange-500`
          }
          onClick={() => isMobile && toggleMobileMenu(false)}
        >
          {link.label}
        </NavLink>
      </motion.div>
    ));
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center gap-4">
        {renderNavLinks()}
        
        <LanguageSwitcher currentLang={currentLang} setLanguage={setLanguage} />

        <div className="flex items-center gap-3 ml-4">
          <motion.button
            onClick={onOpenChat}
            className="p-2 bg-orange-600 text-white rounded-full hover:bg-orange-700 transition-colors duration-200"
            aria-label="AI Travel Assistant"
            whileHover={{ scale: 1.1, rotate: 10 }}
          >
            <AiOutlineRobot size={20} />
          </motion.button>
          
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-700">
                Welcome, {user.displayName || user.email}!
              </span>
              <motion.button
                onClick={logout}
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-orange-600"
                whileHover={{ scale: 1.05 }}
              >
                Logout
              </motion.button>
            </div>
          ) : (
            <NavLink to="/login" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-orange-600">
              Login
            </NavLink>
          )}
        </div>
      </nav>

      {/* Mobile Navigation */}
      <motion.div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
        initial={false}
        animate={isMobileMenuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <nav className="bg-white shadow-lg mt-2 rounded-lg p-4 space-y-2">
          {renderNavLinks(true)}
          
          <div className="border-t pt-3">
            <LanguageSwitcher currentLang={currentLang} setLanguage={setLanguage} />
          </div>
          
          <div className="px-4 py-2 flex gap-3">
            <motion.button
              onClick={onOpenChat}
              className="p-2 bg-orange-600 text-white rounded-full hover:bg-orange-700 transition-colors duration-200"
              aria-label="AI Travel Assistant"
              whileHover={{ scale: 1.1 }}
            >
              <AiOutlineRobot size={20} />
            </motion.button>
            
            {user ? (
              <motion.button
                onClick={() => {
                  logout();
                  toggleMobileMenu(false);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-orange-600"
                whileHover={{ scale: 1.05 }}
              >
                Logout
              </motion.button>
            ) : (
              <NavLink to="/login" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-orange-600">
                Login
              </NavLink>
            )}
          </div>
        </nav>
      </motion.div>
    </>
  );
};

export default RoleBasedNavigation;

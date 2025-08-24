import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const PlanYourVisitPage = ({ destinationName, destinationData }) => {
  const [selectedPackage, setSelectedPackage] = useState(null);

  const packages = [
    {
      id: 1,
      name: "Day Trip",
      duration: "1 Day",
      price: "₹2,500 - ₹5,000",
      description: "Perfect for a quick getaway. Includes transportation, guide, and basic meals.",
      features: [
        "Round-trip transportation from Pune/Mumbai",
        "Professional tour guide",
        "Basic meals (breakfast & lunch)",
        "Entry fees to major attractions",
        "Basic insurance coverage"
      ],
      icon: "🌅"
    },
    {
      id: 2,
      name: "Weekend Package",
      duration: "2 Days / 1 Night",
      price: "₹8,000 - ₹15,000",
      description: "Ideal weekend escape with comfortable accommodation and comprehensive sightseeing.",
      features: [
        "Round-trip transportation",
        "1 night accommodation in 3-star hotel",
        "All meals included",
        "Professional tour guide",
        "Entry fees to all attractions",
        "Evening entertainment",
        "Travel insurance"
      ],
      icon: "🏨"
    },
    {
      id: 3,
      name: "Extended Tour",
      duration: "3 Days / 2 Nights",
      price: "₹15,000 - ₹25,000",
      description: "Comprehensive tour with luxury accommodation and exclusive experiences.",
      features: [
        "Round-trip transportation",
        "2 nights in 4-star hotel",
        "All meals with local cuisine",
        "Expert tour guide",
        "All entry fees and permits",
        "Adventure activities",
        "Evening cultural programs",
        "Premium travel insurance",
        "Photography assistance"
      ],
      icon: "🌟"
    },
    {
      id: 4,
      name: "Custom Package",
      duration: "Flexible",
      price: "Custom Quote",
      description: "Tailored to your specific requirements and preferences.",
      features: [
        "Customized itinerary",
        "Choice of accommodation",
        "Flexible duration",
        "Special dietary requirements",
        "Private transportation",
        "Personal tour guide",
        "Adventure activities",
        "Photography/videography",
        "Luxury add-ons available"
      ],
      icon: "🎯"
    }
  ];

  const travelTips = [
    {
      title: "Best Time to Visit",
      content: destinationData?.bestTimeToVisit || "October to March for pleasant weather",
      icon: "📅"
    },
    {
      title: "How to Reach",
      content: "Direct cab service from Pune/Mumbai. Flight options available to nearest airports.",
      icon: "✈️"
    },
    {
      title: "What to Pack",
      content: "Comfortable clothing, walking shoes, camera, water bottle, and essential medications.",
      icon: "🎒"
    },
    {
      title: "Local Customs",
      content: "Respect local traditions, dress modestly at religious sites, and ask permission before photography.",
      icon: "🙏"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=600&fit=crop"
            alt="Travel planning backdrop"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-6 py-24">
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Plan Your Visit to {destinationName}
            </h1>
            <p className="text-xl md:text-2xl mb-6 opacity-90">
              Choose from our carefully curated packages and start your adventure
            </p>
            <Link 
              to="/booking" 
              className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300 inline-block"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>

      {/* Packages Section */}
      <div className="container mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Choose Your Package
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {packages.map((pkg) => (
            <div 
              key={pkg.id}
              className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border-2 ${
                selectedPackage?.id === pkg.id ? 'border-purple-500' : 'border-transparent'
              }`}
              onClick={() => setSelectedPackage(pkg)}
            >
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">{pkg.icon}</div>
                <h3 className="text-2xl font-bold text-gray-800">{pkg.name}</h3>
                <p className="text-gray-600">{pkg.duration}</p>
                <p className="text-2xl font-bold text-purple-600 mt-2">{pkg.price}</p>
              </div>
              
              <p className="text-gray-700 mb-4 text-sm">{pkg.description}</p>
              
              <ul className="space-y-2 mb-6">
                {pkg.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-600">
                    <span className="text-green-500 mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition duration-300">
                Select Package
              </button>
            </div>
          ))}
        </div>

        {/* Travel Tips Section */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-16">
          <h3 className="text-3xl font-bold text-center mb-8 text-gray-800">
            Travel Tips & Information
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {travelTips.map((tip, index) => (
              <div key={index} className="text-center p-4">
                <div className="text-3xl mb-3">{tip.icon}</div>
                <h4 className="text-lg font-semibold mb-2 text-gray-800">{tip.title}</h4>
                <p className="text-gray-600 text-sm">{tip.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h3>
          <p className="text-xl mb-6 opacity-90">
            Contact our travel experts for personalized assistance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300"
            >
              Contact Us
            </Link>
            <a 
              href="tel:+919822312345" 
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition duration-300"
            >
              Call Now: +91 98223 12345
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanYourVisitPage;

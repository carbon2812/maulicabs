import React, { useState, useEffect } from 'react';
import { FaMapMarkedAlt, FaCar, FaUsers, FaShieldAlt, FaClock, FaStar, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const NetworkPage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const networkStats = [
    { icon: <FaMapMarkedAlt />, number: "500+", label: "Destinations Covered" },
    { icon: <FaCar />, number: "50+", label: "Premium Vehicles" },
    { icon: <FaUsers />, number: "100+", label: "Expert Drivers" },
    { icon: <FaShieldAlt />, number: "24/7", label: "Safety Support" }
  ];

  const majorCities = [
    {
      name: "Mumbai",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      description: "Financial capital with Gateway of India, Marine Drive, and Bollywood",
      attractions: ["Gateway of India", "Marine Drive", "Juhu Beach", "Elephanta Caves"]
    },
    {
      name: "Pune",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      description: "Oxford of the East with rich history, culture, and educational institutions",
      attractions: ["Shaniwar Wada", "Aga Khan Palace", "Sinhagad Fort", "Koregaon Park"]
    },
    {
      name: "Delhi",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      description: "Capital city with historical monuments and modern infrastructure",
      attractions: ["Red Fort", "Qutub Minar", "India Gate", "Humayun's Tomb"]
    },
    {
      name: "Bangalore",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      description: "Silicon Valley of India with pleasant weather and tech culture",
      attractions: ["Lalbagh Garden", "Cubbon Park", "Vidhana Soudha", "ISKCON Temple"]
    }
  ];

  const serviceAreas = [
    {
      region: "Maharashtra",
      cities: ["Mumbai", "Pune", "Nagpur", "Aurangabad", "Nashik", "Kolhapur"],
      description: "Complete coverage across Maharashtra with premium services"
    },
    {
      region: "Karnataka",
      cities: ["Bangalore", "Mysore", "Mangalore", "Hubli", "Belgaum"],
      description: "Extensive network covering major cities and tourist destinations"
    },
    {
      region: "Goa",
      cities: ["Panaji", "Margao", "Vasco da Gama", "Mapusa", "Ponda"],
      description: "Beach paradise with reliable transportation services"
    },
    {
      region: "Delhi NCR",
      cities: ["New Delhi", "Gurgaon", "Noida", "Faridabad", "Ghaziabad"],
      description: "Capital region with comprehensive travel solutions"
    }
  ];

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: "Call Us",
      details: ["+91 98223 12345", "+91 98223 12346"],
      action: "tel:+919822312345"
    },
    {
      icon: <FaEnvelope />,
      title: "Email Us",
      details: ["info@maulicab.in", "support@maulicab.in"],
      action: "mailto:info@maulicab.in"
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Visit Us",
      details: ["123, Main Street", "Pune, Maharashtra 411001"],
      action: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&h=600&fit=crop"
            alt="Network Map"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h1 className={`text-5xl md:text-7xl font-bold text-white mb-6 transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            Our Network
          </h1>
          <p className={`text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            Connecting India's major cities and destinations with premium travel services
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {networkStats.map((stat, index) => (
              <div
                key={index}
                className={`text-center p-8 rounded-2xl bg-gradient-to-br from-orange-50 to-orange-100 transition-all duration-1000 delay-${index * 200} ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
              >
                <div className="text-orange-500 text-4xl mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Major Cities Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Major Cities We Serve
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Explore our extensive network covering India's most important cities
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {majorCities.map((city, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <img
                  src={city.image}
                  alt={city.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {city.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {city.description}
                  </p>
                  <div className="space-y-2">
                    {city.attractions.map((attraction, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-500">
                        <FaStar className="text-orange-500 mr-2 text-xs" />
                        {attraction}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Service Areas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive coverage across multiple states and regions
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {serviceAreas.map((area, index) => (
              <div
                key={index}
                className={`p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 hover:from-orange-50 hover:to-orange-100 transition-all duration-500 transform hover:scale-105 shadow-lg hover:shadow-xl ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {area.region}
                </h3>
                <p className="text-gray-600 mb-6">
                  {area.description}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {area.cities.map((city, idx) => (
                    <div key={idx} className="flex items-center text-gray-700">
                      <FaMapMarkerAlt className="text-orange-500 mr-2 text-sm" />
                      {city}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Get In Touch
            </h2>
            <p className="text-xl text-white opacity-90 max-w-3xl mx-auto">
              Ready to start your journey? Contact us for personalized travel solutions
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className={`text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="text-orange-500 text-4xl mb-4 flex justify-center">
                  {info.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {info.title}
                </h3>
                <div className="space-y-2">
                  {info.details.map((detail, idx) => (
                    <div key={idx} className="text-gray-600">
                      {detail}
                    </div>
                  ))}
                </div>
                <a
                  href={info.action}
                  className="inline-block mt-4 px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors duration-300"
                >
                  Contact Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Explore Our Network?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Book your journey today and experience premium travel across India
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/booking"
              className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Book Now
            </a>
            <a
              href="/contact"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NetworkPage;

import React from 'react';
import { Link } from 'react-router-dom';

const HolidayPage = () => {
  const destinationCategories = [
    {
      id: 1,
      title: "Hill Stations",
      description: "Escape to misty mountains and serene valleys",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop",
      icon: "🏔️"
    },
    {
      id: 2,
      title: "Beaches",
      description: "Sun, sand and sea - perfect coastal getaways",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=300&fit=crop",
      icon: "🏖️"
    },
    {
      id: 3,
      title: "Historical Forts",
      description: "Journey through time with majestic fortresses",
      image: "https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=500&h=300&fit=crop",
      icon: "🏰"
    },
    {
      id: 4,
      title: "Caves & Archaeological Sites",
      description: "Ancient wonders carved in stone",
      image: "https://images.unsplash.com/photo-1604999565976-8913ad2d7a9e?w=500&h=300&fit=crop",
      icon: "🗿"
    },
    {
      id: 5,
      title: "Pilgrimage & Religious Sites",
      description: "Sacred destinations for spiritual journeys",
      image: "https://images.unsplash.com/photo-1548013147-85b8f78f76f4?w=500&h=300&fit=crop",
      icon: "🙏"
    },
    {
      id: 6,
      title: "Wildlife Sanctuaries",
      description: "Encounter exotic wildlife in natural habitats",
      image: "https://images.unsplash.com/photo-1549366021-9f761d040a94?w=500&h=300&fit=crop",
      icon: "🐅"
    },
    {
      id: 7,
      title: "Natural Wonders",
      description: "Breathtaking landscapes and geological marvels",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop",
      icon: "🌿"
    },
    {
      id: 8,
      title: "Adventure & Trekking",
      description: "Thrilling experiences for adrenaline seekers",
      image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=500&h=300&fit=crop",
      icon: "🎒"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=600&fit=crop"
            alt="Holiday destinations"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Discover Your Perfect Holiday
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Explore India's most breathtaking destinations with Mauli Cabs
          </p>
          <a
            href="/booking"
            className="inline-block bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-300"
          >
            Book Your Journey
          </a>
        </div>
      </div>

      {/* Destination Categories */}
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Explore Destinations
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From serene hill stations to thrilling adventures, find your perfect getaway
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {destinationCategories.map((category) => (
            <div
              key={category.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 rounded-full p-2">
                  <span className="text-2xl">{category.icon}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {category.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {category.description}
                </p>

                <Link
                  to={`/${category.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition duration-300 text-center block"
                >
                  Explore {category.title}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Explore?
          </h2>
          <p className="text-xl text-white opacity-90 mb-8">
            Book your dream holiday with Mauli Cabs today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/booking"
              className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-300"
            >
              Book Now
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition duration-300"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HolidayPage;

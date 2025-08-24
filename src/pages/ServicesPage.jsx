import React from 'react';
import { t } from '../utils/translationUtils';

const servicesList = [
  "Pune To Outstation Cab",
  "Pune To Tuljapur Cab",
  "Pune Cabs Service",
  "Pune to Mumbai One Way Cab",
  "Pune Mumbai Car Hire",
  "Pune to Mumbai Taxi Fare",
  "Mumbai Airport Car Rental",
  "Pune Mumbai Daily Cab Service",
  "One Way Taxi Mumbai to Pune",
  "Innova Crysta on Rent in Pune",
  "Ertiga Cab Booking in Pune",
  "Kia Carens On Rent in Pune",
  "Pune To Mumbai Car Rental",
  "Pune To Shirdi Cab Booking",
  "Pune to Mumbai Ertiga Cab",
  "Mumbai Airport to Pune Cab",
  "Pune Taxi Hire",
  "Pune Online Cab Booking",
  "Best Cab Service in Pune",
  "Pune Local Cab Service",
  "Viman Nagar Pune Taxi",
  "Mumbai Airport to Wakad Cab",
  "Mumbai Airport to Swargate Cab",
  "Pune To Mumbai Airport Taxi",
  "Cab Service in Pune",
  "Pune to Goa Cabs",
  "Pune to Mumbai Airport Cab",
  "Pune to Lonavala - Khandala Cab",
  "Pune To Adlabs Imagica Cab Booking",
  "Best Cab Service For Matheran",
  "Pune To Ganpatipule Cab Booking",
  "Pune To Pandharpur Cab Booking",
  "Pune To Jyotirlinga Tour Package",
  "Pune To Ashtavinayak Darshan Cab",
  "Best Cab From Pune To Murud Janjira",
  "Pune To Alibaug Affordable Cab",
  "Pune To Ajanta Ellora Cab",
  "Pune To Sade Teen Shakti Peeth Cab",
  "Pune To Bhimashankar Round Trip",
  "Pune To Nashik And Igatpuri Cab",
  "Pune To Kolhapur Cab Booking",
  "Pune To Tarkarli - Malvan Cab",
  "Pune to Mahabaleshwar Cabs",
  "Shirdi Darshan Package",
  "Mumbai Airport to Viman Nagar Cab",
  "Mumbai Airport to Nigdi Cab",
  "Mumbai Airport to Chakan Cab",
  "Mumbai Airport to Baner Cab",
  "Mumbai Airport to Hinjewadi Cab",
  "Mumbai Airport to Bhosari Cab",
  "Mumbai Airport to Alandi Cab",
  "Mumbai Airport to Dighi Cab",
  "Mumbai Airport to Pimpri Cab",
  "Mumbai Airport to Vishrantwadi Cab",
  "Pune to Shirdi Innova Crysta Cab",
  "Pune to Lavasa City Cabs",
  "Pune to Bhimashankar Cab",
  "Pune to Indore Cabs",
  "Pune to Konkan Darshan Cabs",
  "Pune Cab Fare",
  "Pune Outstation Cabs",
  "Pune to Panchgani Cab Fare",
  "Pune to Mumbai International Airport Cab",
  "Ashtavinayak Darshan Cab",
  "Mumbai to Pune Cabs",
  "Pune Airport Cabs",
  "Pune to Kolhapur Cab",
  "Tempo Traveller On Rent in Pune",
  "Urbania On Rent in Pune",
  "Pune to Mumbai International Airport Cab",
  "Pune to Mumbai Online Cab Booking",
  "Pimpri Chinchwad to Mumbai Cab",
  "Baner to Mumbai Cabs",
  "Hinjewadi to Mumbai Cab",
  "Pimple Saudagar to Mumbai Cab Service",
  "Mumbai Airport to Dhanori Cab",
  "Mumbai Airport to Kharadi Cab",
  "Mumbai Airport to Chandannagar Cab",
  "Mumbai Airport to Wagholi Cab",
  "Mumbai Airport to Wadgaon Sheri Cab",
  "Mumbai Airport to Kalyani Nagar Cab",
  "Mumbai Airport to Aundh Cab",
  "Mumbai Airport to Nashik Fata Cab",
  "Mumbai Airport to Vallabh Nagar Cab",
  "Mumbai Airport to Pashan Cab"
];

// Enhanced services with additional offerings
const enhancedServices = [
  {
    category: "🚗 Transportation Services",
    services: [
      "Premium AC Cabs & Buses",
      "Luxury Car Rentals",
      "Airport Pickup & Drop",
      "24/7 Taxi Service",
      "One-Way & Round Trip",
      "Group Travel Solutions"
    ]
  },
  {
    category: "🏨 Accommodation & Hospitality",
    services: [
      "Hotel Booking Assistance",
      "Premium Hotel Tie-ups",
      "Budget to Luxury Options",
      "Last-minute Bookings",
      "Group Accommodation",
      "Special Festival Packages"
    ]
  },
  {
    category: "🍽️ Food & Dining",
    services: [
      "Meal Packages",
      "Restaurant Reservations",
      "Local Cuisine Tours",
      "Dietary Requirements",
      "Picnic Arrangements",
      "Special Diet Menus"
    ]
  },
  {
    category: "🗺️ Travel Assistance",
    services: [
      "Professional Tour Guides",
      "Local Expert Drivers",
      "Customized Itineraries",
      "Sightseeing Packages",
      "Pilgrimage Tours",
      "Adventure Activities"
    ]
  },
  {
    category: "🎒 Travel Essentials",
    services: [
      "24/7 Customer Support",
      "Emergency Help Kit",
      "Mineral Water Supply",
      "First Aid Assistance",
      "Travel Insurance",
      "Luggage Assistance"
    ]
  },
  {
    category: "🎯 Special Services",
    services: [
      "Corporate Travel Solutions",
      "Wedding & Event Transport",
      "Senior Citizen Packages",
      "Student Discounts",
      "Festival Special Rates",
      "VIP Treatment Options"
    ]
  }
];

function ServicesPage({ lang }) {
  return (
    <main className="min-h-screen p-8 max-w-7xl mx-auto">
      <h1 className="text-4xl font-orbitron mb-8 text-orange-600 text-center">
        {t('services.title', lang)}
      </h1>
      
      <div className="mb-8">
        <p className="text-center text-gray-300 max-w-3xl mx-auto">
          Experience comprehensive travel solutions with Mauli Cabs. From premium transportation 
          to complete travel packages, we ensure your journey is comfortable, safe, and memorable.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {enhancedServices.map((serviceGroup, index) => (
          <div key={index} className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-orange-400 mb-4">{serviceGroup.category}</h3>
            <ul className="space-y-2">
              {serviceGroup.services.map((service, serviceIndex) => (
                <li key={serviceIndex} className="text-gray-300 text-sm flex items-center">
                  <span className="text-orange-500 mr-2">✓</span>
                  {service}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Traditional Services */}
      <div className="mt-12">
        <h2 className="text-2xl font-orbitron mb-6 text-orange-600 text-center">
          Popular Routes & Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {servicesList.map((service, index) => (
            <div key={index} className="bg-gray-800 rounded-lg p-4 text-center">
              <p className="text-gray-300 text-sm">{service}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 bg-gray-800 rounded-lg p-8 text-center">
        <h3 className="text-2xl font-orbitron mb-4 text-orange-400">
          {t('services.contact', lang)}
        </h3>
        <div className="space-y-2 text-gray-300">
          <p><strong>Phone:</strong> +91 7972733209, +91 9763272775</p>
          <p><strong>Email:</strong> booking@maulicabs.com</p>
          <p><strong>Support:</strong> 24/7 Customer Service Available</p>
          <p><strong>Emergency:</strong> +91 9763272775 (24/7 Helpline)</p>
        </div>
        
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-orange-600 text-white p-3 rounded">
            <strong>24/7 Support</strong>
            <br />Always Available
          </div>
          <div className="bg-orange-600 text-white p-3 rounded">
            <strong>Emergency Kit</strong>
            <br />Safety First
          </div>
          <div className="bg-orange-600 text-white p-3 rounded">
            <strong>Water Supply</strong>
            <br />Complimentary
          </div>
        </div>
      </div>
    </main>
  );
}

export default ServicesPage;

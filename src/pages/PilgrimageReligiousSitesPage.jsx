import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Placeholder image for religious sites without an image
const fallbackImage = "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=300&fit=crop";

const PilgrimageReligiousSitesPage = () => {
  const [selectedState, setSelectedState] = useState(null);

  // Maharashtra Religious Sites
  const maharashtraReligiousSites = [
    {
      id: 1,
      name: "Shirdi Sai Baba Temple",
      image: fallbackImage,
      information: "One of India's most visited religious sites, dedicated to Sai Baba. Known for its spiritual atmosphere and miraculous experiences.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Samadhi Mandir", "Dwarkamai", "Chavadi", "Lendi Garden"],
      icon: "🕉️"
    },
    {
      id: 2,
      name: "Trimbakeshwar Temple",
      image: fallbackImage,
      information: "One of the 12 Jyotirlingas, this ancient temple is located at the source of the Godavari River. Famous for its unique architecture.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Godavari River", "Brahmagiri Hill", "Anjaneri Fort", "Nashik"],
      icon: "🕉️"
    },
    {
      id: 3,
      name: "Bhimashankar Temple",
      image: fallbackImage,
      information: "Another Jyotirlinga temple located in the Sahyadri mountains. Known for its spiritual significance and natural beauty.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Wildlife Sanctuary", "Gupt Bhimashankar", "Trekking Trails", "Mountain Views"],
      icon: "🕉️"
    },
    {
      id: 4,
      name: "Ganpatipule Temple",
      image: fallbackImage,
      information: "A sacred temple dedicated to Lord Ganesha, located on a pristine beach. Known for its Swayambhu (self-manifested) idol.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Ganpatipule Beach", "Jaigad Fort", "Ratnagiri", "Konkan Coast"],
      icon: "🕉️"
    },
    {
      id: 5,
      name: "Tuljapur Bhavani Temple",
      image: fallbackImage,
      information: "One of the 51 Shakti Peethas, dedicated to Goddess Bhavani. Famous for its spiritual significance and annual festivals.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Osmanabad", "Ancient Architecture", "Festivals", "Spiritual Retreats"],
      icon: "🕉️"
    }
  ];

  // Uttar Pradesh Religious Sites
  const uttarPradeshReligiousSites = [
    {
      id: 1,
      name: "Varanasi (Kashi)",
      image: fallbackImage,
      information: "The holiest city in Hinduism, located on the banks of the Ganges. Known for its ghats, temples, and spiritual atmosphere.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Ganga Ghats", "Kashi Vishwanath Temple", "Sarnath", "Ganga Aarti"],
      icon: "🕉️"
    },
    {
      id: 2,
      name: "Ayodhya",
      image: fallbackImage,
      information: "Birthplace of Lord Rama, this ancient city is one of the seven most sacred cities in Hinduism.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Ram Janmabhoomi", "Hanuman Garhi", "Kanak Bhawan", "Saryu River"],
      icon: "🕉️"
    },
    {
      id: 3,
      name: "Mathura",
      image: fallbackImage,
      information: "Birthplace of Lord Krishna, this city is filled with temples and spiritual significance.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Krishna Janmabhoomi", "Dwarkadhish Temple", "Vrindavan", "Yamuna River"],
      icon: "🕉️"
    },
    {
      id: 4,
      name: "Vrindavan",
      image: fallbackImage,
      information: "Where Lord Krishna spent his childhood, this holy city is known for its numerous temples and spiritual atmosphere.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Banke Bihari Temple", "ISKCON Temple", "Mathura", "Yamuna River"],
      icon: "🕉️"
    },
    {
      id: 5,
      name: "Prayagraj (Allahabad)",
      image: fallbackImage,
      information: "Famous for the Kumbh Mela, this city is located at the confluence of three rivers - Ganga, Yamuna, and Saraswati.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Triveni Sangam", "Anand Bhavan", "Hanuman Mandir", "Kumbh Mela"],
      icon: "🕉️"
    }
  ];

  // Tamil Nadu Religious Sites
  const tamilNaduReligiousSites = [
    {
      id: 1,
      name: "Meenakshi Temple",
      image: fallbackImage,
      information: "One of the most famous temples in South India, dedicated to Goddess Meenakshi and Lord Sundareswarar.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Madurai", "Thirumalai Nayak Palace", "Gandhi Museum", "Vaigai River"],
      icon: "🕉️"
    },
    {
      id: 2,
      name: "Rameshwaram Temple",
      image: fallbackImage,
      information: "One of the 12 Jyotirlingas, this temple is famous for its sacred waters and spiritual significance.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Dhanushkodi", "Pamban Bridge", "Coral Reefs", "Beach"],
      icon: "🕉️"
    },
    {
      id: 3,
      name: "Tirupati Balaji",
      image: fallbackImage,
      information: "One of the most visited religious sites in the world, dedicated to Lord Venkateswara.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Tirumala Hills", "Temple Complex", "Laddu Prasadam", "Pilgrimage"],
      icon: "🕉️"
    },
    {
      id: 4,
      name: "Kanchipuram Temples",
      image: fallbackImage,
      information: "Known as the 'City of Thousand Temples', this ancient city is famous for its magnificent temples.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Kailasanathar Temple", "Varadharaja Temple", "Silk Sarees", "Ancient Architecture"],
      icon: "🕉️"
    }
  ];

  // Kerala Religious Sites
  const keralaReligiousSites = [
    {
      id: 1,
      name: "Sabarimala Temple",
      image: fallbackImage,
      information: "One of the most important pilgrimage sites in Kerala, dedicated to Lord Ayyappa.",
      bestTimeToVisit: "November to January (Mandalam-Makaravilakku)",
      nearbyAttractions: ["Pamba River", "Erumeli", "Periyar Tiger Reserve", "Trekking"],
      icon: "🕉️"
    },
    {
      id: 2,
      name: "Guruvayur Temple",
      image: fallbackImage,
      information: "Known as the 'Dwaraka of the South', this temple is dedicated to Lord Krishna.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Krishna Temple", "Elephant Sanctuary", "Kerala Culture", "Traditional Architecture"],
      icon: "🕉️"
    },
    {
      id: 3,
      name: "Padmanabhaswamy Temple",
      image: fallbackImage,
      information: "One of the richest temples in the world, dedicated to Lord Vishnu in his Anantha Shayana form.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Thiruvananthapuram", "Kovalam Beach", "Kerala Museum", "Traditional Architecture"],
      icon: "🕉️"
    }
  ];

  // Gujarat Religious Sites
  const gujaratReligiousSites = [
    {
      id: 1,
      name: "Somnath Temple",
      image: fallbackImage,
      information: "The first of the 12 Jyotirlingas, this temple has been destroyed and rebuilt several times.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Somnath Beach", "Triveni Sangam", "Ancient Ruins", "Arabian Sea"],
      icon: "🕉️"
    },
    {
      id: 2,
      name: "Dwarkadhish Temple",
      image: fallbackImage,
      information: "One of the four main Dhams, this temple is dedicated to Lord Krishna.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Dwarka Beach", "Bet Dwarka", "Gomti Ghat", "Ancient City"],
      icon: "🕉️"
    },
    {
      id: 3,
      name: "Palanpur",
      image: fallbackImage,
      information: "Famous for its Jain temples and spiritual significance.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Jain Temples", "Ancient Architecture", "Spiritual Retreats", "Cultural Heritage"],
      icon: "🕉️"
    }
  ];

  // Map state to its religious sites array
  const stateReligiousSites = {
    maharashtra: maharashtraReligiousSites,
    uttarpradesh: uttarPradeshReligiousSites,
    tamilnadu: tamilNaduReligiousSites,
    kerala: keralaReligiousSites,
    gujarat: gujaratReligiousSites
  };

  // Render religious sites for the selected state
  const renderReligiousSites = (sites, stateName) => (
    <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 max-w-6xl mx-auto text-left">
      <h2 className="text-3xl font-bold mb-6 text-center">{stateName} Religious Sites</h2>
      {sites.map((site) => (
        <div key={site.id} className="mb-8 border-b border-gray-300 pb-6">
          <h3 className="text-2xl font-semibold mb-3">{site.name} {site.icon}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <img
                src={site.image || fallbackImage}
                alt={site.name}
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
            <div>
              <p className="mb-3"><strong>Information:</strong> {site.information}</p>
              <p className="mb-3"><strong>Best Time to Visit:</strong> <span className="text-blue-600">{site.bestTimeToVisit}</span></p>
              <p className="mb-2"><strong>Nearby Attractions:</strong></p>
              <ul className="list-disc list-inside mb-4">
                {site.nearbyAttractions.length > 0 ? (
                  site.nearbyAttractions.map((attraction, index) => (
                    <li key={index}>{attraction}</li>
                  ))
                ) : (
                  <li>No attractions listed</li>
                )}
              </ul>
              <Link 
                to="/plan-your-visit" 
                state={{ destinationName: site.name, destinationData: site }}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition duration-300 inline-block"
              >
                Plan Your Visit
              </Link>
            </div>
          </div>
        </div>
      ))}
      <div className="text-center">
        <button
          onClick={() => setSelectedState(null)}
          className="mt-6 bg-gray-300 text-gray-800 py-2 px-6 rounded-lg font-semibold hover:bg-gray-400 transition duration-300"
        >
          Back to States
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=1920&h=600&fit=crop"
            alt="Scenic temple backdrop"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-6 py-24">
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Pilgrimage & Religious Sites
            </h1>
            <p className="text-xl md:text-2xl mb-6 opacity-90">
              Discover sacred destinations and spiritual centers across India
            </p>

            {/* State-wise Categories Display */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {Object.keys(stateReligiousSites).map((state) => (
                <div
                  key={state}
                  className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-3 py-1 cursor-pointer hover:bg-opacity-30 transition-all"
                  onClick={() => setSelectedState(state)}
                  role="button"
                  aria-label={`Select ${state} religious sites`}
                >
                  <span className="text-xs font-semibold">
                    {state === 'maharashtra' && '🕉️ Maharashtra'}
                    {state === 'uttarpradesh' && '🕉️ Uttar Pradesh'}
                    {state === 'tamilnadu' && '🕉️ Tamil Nadu'}
                    {state === 'kerala' && '🕉️ Kerala'}
                    {state === 'gujarat' && '🕉️ Gujarat'}
                  </span>
                </div>
              ))}
            </div>

            {/* State-wise Religious Site Details */}
            {selectedState && stateReligiousSites[selectedState] ? (
              renderReligiousSites(
                stateReligiousSites[selectedState],
                selectedState.charAt(0).toUpperCase() + selectedState.slice(1)
              )
            ) : (
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 max-w-6xl mx-auto text-center">
                <p className="text-lg">Select a state above to view detailed religious site information</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PilgrimageReligiousSitesPage;

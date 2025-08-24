import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Placeholder image for forts without an image
const fallbackImage = "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=300&fit=crop";

const HistoricalFortsPage = () => {
  const [selectedState, setSelectedState] = useState(null);

  // Maharashtra Forts
  const maharashtraForts = [
    {
      id: 1,
      name: "Raigad Fort",
      image: fallbackImage,
      information: "The capital of Chhatrapati Shivaji Maharaj's kingdom, this hilltop fort offers breathtaking views and rich historical significance. It was the site of Shivaji's coronation.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Shivaji Maharaj Samadhi", "Takmak Tok", "Hirakani Buruj", "Gangasagar Lake"],
      icon: "🏰"
    },
    {
      id: 2,
      name: "Sinhagad Fort",
      image: fallbackImage,
      information: "Famous for the Battle of Sinhagad where Tanaji Malusare fought bravely. The fort offers spectacular views of Pune city and surrounding hills.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Tanaji Samadhi", "Kalyan Darwaza", "Pune City View", "Trekking Trails"],
      icon: "🏰"
    },
    {
      id: 3,
      name: "Pratapgad Fort",
      image: fallbackImage,
      information: "Built by Chhatrapati Shivaji Maharaj, this fort is famous for the historic battle between Shivaji and Afzal Khan. It offers panoramic views of the Sahyadri mountains.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Afzal Khan's Tomb", "Bhavani Temple", "Mahadev Temple", "Mountain Views"],
      icon: "🏰"
    },
    {
      id: 4,
      name: "Shivneri Fort",
      image: fallbackImage,
      information: "Birthplace of Chhatrapati Shivaji Maharaj, this fort has great historical and cultural significance. It features ancient temples and water cisterns.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Shivaji Birthplace", "Shivai Devi Temple", "Ancient Temples", "Water Cisterns"],
      icon: "🏰"
    },
    {
      id: 5,
      name: "Lohagad Fort",
      image: fallbackImage,
      information: "Known for its strategic location and the famous 'Vinchu Kata' (scorpion tail) structure. Popular for trekking and offers beautiful views of Pawna Lake.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Vinchu Kata", "Pawna Lake", "Visapur Fort", "Trekking Trails"],
      icon: "🏰"
    }
  ];

  // Rajasthan Forts
  const rajasthanForts = [
    {
      id: 1,
      name: "Amber Fort",
      image: fallbackImage,
      information: "A magnificent fort-palace complex known for its artistic Hindu style elements and beautiful mirror work. Famous for elephant rides and light shows.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Sheesh Mahal", "Ganesh Pol", "Diwan-e-Aam", "Elephant Rides"],
      icon: "🏰"
    },
    {
      id: 2,
      name: "Mehrangarh Fort",
      image: fallbackImage,
      information: "One of India's largest forts, towering 400 feet above Jodhpur. Known for its massive walls, intricate carvings, and rich history.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Museum", "Palace Complex", "Rao Jodha Desert Park", "Jaswant Thada"],
      icon: "🏰"
    },
    {
      id: 3,
      name: "Chittorgarh Fort",
      image: fallbackImage,
      information: "The largest fort in India, symbolizing Rajput valor and sacrifice. Famous for the stories of Rani Padmini and Maharana Pratap.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Vijay Stambh", "Kirti Stambh", "Rana Kumbha Palace", "Padmini Palace"],
      icon: "🏰"
    },
    {
      id: 4,
      name: "Jaisalmer Fort",
      image: fallbackImage,
      information: "Known as the 'Golden Fort' due to its yellow sandstone walls. A living fort where people still reside, offering a unique cultural experience.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Jain Temples", "Royal Palace", "Havelis", "Desert Safari"],
      icon: "🏰"
    },
    {
      id: 5,
      name: "Kumbhalgarh Fort",
      image: fallbackImage,
      information: "Birthplace of Maharana Pratap, this fort has the second-longest wall in the world after the Great Wall of China.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Badal Mahal", "Kumbhalgarh Wildlife Sanctuary", "Light and Sound Show", "Trekking"],
      icon: "🏰"
    }
  ];

  // Madhya Pradesh Forts
  const madhyaPradeshForts = [
    {
      id: 1,
      name: "Gwalior Fort",
      image: fallbackImage,
      information: "Known as the 'Gibraltar of India', this ancient fort has witnessed many battles and is famous for its unique architecture and temples.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Man Singh Palace", "Sas Bahu Temples", "Teli Ka Mandir", "Light and Sound Show"],
      icon: "🏰"
    },
    {
      id: 2,
      name: "Orchha Fort",
      image: fallbackImage,
      information: "A complex of palaces and temples built by the Bundela rulers. Known for its beautiful architecture and serene Betwa River setting.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Jahangir Mahal", "Raj Mahal", "Raja Ram Temple", "Betwa River"],
      icon: "🏰"
    },
    {
      id: 3,
      name: "Mandu Fort",
      image: fallbackImage,
      information: "Also known as Mandavgarh, this fort city is famous for its Afghan architecture and the love story of Baz Bahadur and Rani Roopmati.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Jahaz Mahal", "Hindola Mahal", "Rani Roopmati Pavilion", "Baz Bahadur Palace"],
      icon: "🏰"
    }
  ];

  // Karnataka Forts
  const karnatakaForts = [
    {
      id: 1,
      name: "Chitradurga Fort",
      image: fallbackImage,
      information: "Known as 'Kallina Kote' (Stone Fortress), this massive fort has seven circular walls and is famous for the story of Obavva.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Obavva Kindi", "Ancient Temples", "Water Tanks", "Rock Formations"],
      icon: "🏰"
    },
    {
      id: 2,
      name: "Bidar Fort",
      image: fallbackImage,
      information: "A magnificent fort built by the Bahmani Sultans, known for its unique architecture and beautiful gardens.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Rangin Mahal", "Gagan Mahal", "Solah Khamba Mosque", "Madrasa"],
      icon: "🏰"
    },
    {
      id: 3,
      name: "Bellary Fort",
      image: fallbackImage,
      information: "A historic fort with both Hindu and Muslim architectural elements, offering panoramic views of the city.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Upper Fort", "Lower Fort", "Ancient Temples", "City Views"],
      icon: "🏰"
    }
  ];

  // Tamil Nadu Forts
  const tamilNaduForts = [
    {
      id: 1,
      name: "Vellore Fort",
      image: fallbackImage,
      information: "A 16th-century fort known for its massive stone walls and the famous Jalakandeswarar Temple within its premises.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Jalakandeswarar Temple", "Government Museum", "Moat", "Ancient Architecture"],
      icon: "🏰"
    },
    {
      id: 2,
      name: "Gingee Fort",
      image: fallbackImage,
      information: "Known as the 'Troy of the East', this fort complex consists of three hills and was considered impregnable by many rulers.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Krishnagiri", "Rajagiri", "Chakkilidurg", "Ancient Temples"],
      icon: "🏰"
    },
    {
      id: 3,
      name: "Fort St. George",
      image: fallbackImage,
      information: "The first English fortress in India, built by the British East India Company. Now houses the Tamil Nadu Legislative Assembly.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["St. Mary's Church", "Museum", "Flag Staff", "Marina Beach"],
      icon: "🏰"
    }
  ];

  // Map state to its forts array
  const stateForts = {
    maharashtra: maharashtraForts,
    rajasthan: rajasthanForts,
    madhyapradesh: madhyaPradeshForts,
    karnataka: karnatakaForts,
    tamilnadu: tamilNaduForts
  };

  // Render forts for the selected state
  const renderForts = (forts, stateName) => (
    <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 max-w-6xl mx-auto text-left">
      <h2 className="text-3xl font-bold mb-6 text-center">{stateName} Historical Forts</h2>
      {forts.map((fort) => (
        <div key={fort.id} className="mb-8 border-b border-gray-300 pb-6">
          <h3 className="text-2xl font-semibold mb-3">{fort.name} {fort.icon}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <img
                src={fort.image || fallbackImage}
                alt={fort.name}
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
            <div>
              <p className="mb-3"><strong>Information:</strong> {fort.information}</p>
              <p className="mb-3"><strong>Best Time to Visit:</strong> <span className="text-blue-600">{fort.bestTimeToVisit}</span></p>
              <p className="mb-2"><strong>Nearby Attractions:</strong></p>
              <ul className="list-disc list-inside mb-4">
                {fort.nearbyAttractions.length > 0 ? (
                  fort.nearbyAttractions.map((attraction, index) => (
                    <li key={index}>{attraction}</li>
                  ))
                ) : (
                  <li>No attractions listed</li>
                )}
              </ul>
              <Link 
                to="/plan-your-visit" 
                state={{ destinationName: fort.name, destinationData: fort }}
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
            alt="Scenic fort backdrop"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-6 py-24">
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Historical Forts of India
            </h1>
            <p className="text-xl md:text-2xl mb-6 opacity-90">
              Discover magnificent forts across all Indian states
            </p>

            {/* State-wise Categories Display */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {Object.keys(stateForts).map((state) => (
                <div
                  key={state}
                  className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-3 py-1 cursor-pointer hover:bg-opacity-30 transition-all"
                  onClick={() => setSelectedState(state)}
                  role="button"
                  aria-label={`Select ${state} forts`}
                >
                  <span className="text-xs font-semibold">
                    {state === 'maharashtra' && '🏰 Maharashtra'}
                    {state === 'rajasthan' && '🏰 Rajasthan'}
                    {state === 'madhyapradesh' && '🏰 Madhya Pradesh'}
                    {state === 'karnataka' && '🏰 Karnataka'}
                    {state === 'tamilnadu' && '🏰 Tamil Nadu'}
                  </span>
                </div>
              ))}
            </div>

            {/* State-wise Fort Details */}
            {selectedState && stateForts[selectedState] ? (
              renderForts(
                stateForts[selectedState],
                selectedState.charAt(0).toUpperCase() + selectedState.slice(1)
              )
            ) : (
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 max-w-6xl mx-auto text-center">
                <p className="text-lg">Select a state above to view detailed fort information</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoricalFortsPage;

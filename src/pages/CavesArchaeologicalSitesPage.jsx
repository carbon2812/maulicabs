import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Placeholder image for caves without an image
const fallbackImage = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop";

const CavesArchaeologicalSitesPage = () => {
  const [selectedState, setSelectedState] = useState(null);

  // Maharashtra Caves
  const maharashtraCaves = [
    {
      id: 1,
      name: "Ajanta Caves",
      image: fallbackImage,
      information: "A UNESCO World Heritage site featuring 30 rock-cut Buddhist cave monuments dating from 2nd century BCE. Famous for their stunning paintings and sculptures.",
      bestTimeToVisit: "November to March",
      nearbyAttractions: ["Ellora Caves", "Aurangabad", "Bibi Ka Maqbara", "Daulatabad Fort"],
      icon: "🕳️"
    },
    {
      id: 2,
      name: "Ellora Caves",
      image: fallbackImage,
      information: "Another UNESCO World Heritage site with 34 caves representing Buddhist, Hindu, and Jain monuments. The Kailasa Temple is a masterpiece of rock-cut architecture.",
      bestTimeToVisit: "November to March",
      nearbyAttractions: ["Kailasa Temple", "Ajanta Caves", "Aurangabad", "Grishneshwar Temple"],
      icon: "🕳️"
    },
    {
      id: 3,
      name: "Elephanta Caves",
      image: fallbackImage,
      information: "Located on Elephanta Island near Mumbai, these caves feature rock-cut stone sculptures dedicated to Shiva. Famous for the Trimurti sculpture.",
      bestTimeToVisit: "November to March",
      nearbyAttractions: ["Gateway of India", "Mumbai", "Marine Drive", "Colaba Causeway"],
      icon: "🕳️"
    },
    {
      id: 4,
      name: "Bhimashankar Caves",
      image: fallbackImage,
      information: "Ancient caves near the Bhimashankar Temple, known for their spiritual significance and natural formations.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Bhimashankar Temple", "Wildlife Sanctuary", "Gupt Bhimashankar", "Trekking Trails"],
      icon: "🕳️"
    },
    {
      id: 5,
      name: "Karla Caves",
      image: fallbackImage,
      information: "Ancient Buddhist rock-cut caves dating back to 2nd century BCE, known for their chaitya hall and intricate carvings.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Bhaja Caves", "Lonavala", "Khandala", "Tiger's Leap"],
      icon: "🕳️"
    }
  ];

  // Madhya Pradesh Caves
  const madhyaPradeshCaves = [
    {
      id: 1,
      name: "Bhimbetka Caves",
      image: fallbackImage,
      information: "A UNESCO World Heritage site featuring rock shelters with prehistoric cave paintings dating back to 30,000 years. Known as the 'Cradle of Indian Art'.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Rock Paintings", "Archaeological Museum", "Bhopal", "Sanchi Stupa"],
      icon: "🕳️"
    },
    {
      id: 2,
      name: "Udayagiri Caves",
      image: fallbackImage,
      information: "Ancient rock-cut caves from the Gupta period, featuring Hindu and Jain sculptures and inscriptions.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Vidisha", "Sanchi", "Bhopal", "Ancient Sculptures"],
      icon: "🕳️"
    },
    {
      id: 3,
      name: "Bag Caves",
      image: fallbackImage,
      information: "Rock-cut caves near Bhopal, known for their ancient Buddhist architecture and sculptures.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Bhopal", "Upper Lake", "Lower Lake", "Taj-ul-Masajid"],
      icon: "🕳️"
    }
  ];

  // Karnataka Caves
  const karnatakaCaves = [
    {
      id: 1,
      name: "Badami Caves",
      image: fallbackImage,
      information: "Four cave temples carved out of sandstone cliffs, representing Hindu, Jain, and Buddhist architecture from the 6th century.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Badami Fort", "Bhutanatha Temples", "Aihole", "Pattadakal"],
      icon: "🕳️"
    },
    {
      id: 2,
      name: "Aihole Caves",
      image: fallbackImage,
      information: "Ancient rock-cut caves and temples, often called the 'Cradle of Indian Architecture' with over 125 temples.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Durga Temple", "Lad Khan Temple", "Badami", "Pattadakal"],
      icon: "🕳️"
    },
    {
      id: 3,
      name: "Hampi Caves",
      image: fallbackImage,
      information: "Ancient caves and rock-cut temples in the UNESCO World Heritage site of Hampi, showcasing Vijayanagara architecture.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Virupaksha Temple", "Vittala Temple", "Hampi Bazaar", "Tungabhadra River"],
      icon: "🕳️"
    }
  ];

  // Tamil Nadu Caves
  const tamilNaduCaves = [
    {
      id: 1,
      name: "Mahabalipuram Caves",
      image: fallbackImage,
      information: "Ancient rock-cut caves and temples from the Pallava dynasty, featuring intricate carvings and sculptures.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Shore Temple", "Five Rathas", "Arjuna's Penance", "Beach"],
      icon: "🕳️"
    },
    {
      id: 2,
      name: "Sittanavasal Caves",
      image: fallbackImage,
      information: "Ancient Jain rock-cut caves with beautiful frescoes and paintings dating back to the 2nd century BCE.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Pudukkottai", "Ancient Paintings", "Jain Heritage", "Rock Art"],
      icon: "🕳️"
    },
    {
      id: 3,
      name: "Kazhugumalai Caves",
      image: fallbackImage,
      information: "Ancient rock-cut Jain caves with beautiful sculptures and inscriptions from the 8th century.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Thoothukkudi", "Jain Temples", "Ancient Sculptures", "Rock Formations"],
      icon: "🕳️"
    }
  ];

  // Andhra Pradesh Caves
  const andhraPradeshCaves = [
    {
      id: 1,
      name: "Undavalli Caves",
      image: fallbackImage,
      information: "Ancient rock-cut caves featuring a four-storeyed temple carved out of a single rock, dating back to the 4th-5th century.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Vijayawada", "Krishna River", "Kanaka Durga Temple", "Prakasam Barrage"],
      icon: "🕳️"
    },
    {
      id: 2,
      name: "Borra Caves",
      image: fallbackImage,
      information: "Natural limestone caves formed by the flow of Gosthani River, featuring stunning stalactite and stalagmite formations.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Araku Valley", "Coffee Plantations", "Tribal Museum", "Padmapuram Gardens"],
      icon: "🕳️"
    },
    {
      id: 3,
      name: "Belum Caves",
      image: fallbackImage,
      information: "The second largest cave system in India, featuring natural formations, underground streams, and ancient Buddhist relics.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Kurnool", "Natural Formations", "Underground Streams", "Buddhist Relics"],
      icon: "🕳️"
    }
  ];

  // Map state to its caves array
  const stateCaves = {
    maharashtra: maharashtraCaves,
    madhyapradesh: madhyaPradeshCaves,
    karnataka: karnatakaCaves,
    tamilnadu: tamilNaduCaves,
    andhrapradesh: andhraPradeshCaves
  };

  // Render caves for the selected state
  const renderCaves = (caves, stateName) => (
    <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 max-w-6xl mx-auto text-left">
      <h2 className="text-3xl font-bold mb-6 text-center">{stateName} Caves & Archaeological Sites</h2>
      {caves.map((cave) => (
        <div key={cave.id} className="mb-8 border-b border-gray-300 pb-6">
          <h3 className="text-2xl font-semibold mb-3">{cave.name} {cave.icon}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <img
                src={cave.image || fallbackImage}
                alt={cave.name}
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
            <div>
              <p className="mb-3"><strong>Information:</strong> {cave.information}</p>
              <p className="mb-3"><strong>Best Time to Visit:</strong> <span className="text-blue-600">{cave.bestTimeToVisit}</span></p>
              <p className="mb-2"><strong>Nearby Attractions:</strong></p>
              <ul className="list-disc list-inside mb-4">
                {cave.nearbyAttractions.length > 0 ? (
                  cave.nearbyAttractions.map((attraction, index) => (
                    <li key={index}>{attraction}</li>
                  ))
                ) : (
                  <li>No attractions listed</li>
                )}
              </ul>
              <Link 
                to="/plan-your-visit" 
                state={{ destinationName: cave.name, destinationData: cave }}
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
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=600&fit=crop"
            alt="Scenic caves backdrop"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-6 py-24">
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Caves & Archaeological Sites
            </h1>
            <p className="text-xl md:text-2xl mb-6 opacity-90">
              Discover ancient caves and archaeological wonders across India
            </p>

            {/* State-wise Categories Display */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {Object.keys(stateCaves).map((state) => (
                <div
                  key={state}
                  className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-3 py-1 cursor-pointer hover:bg-opacity-30 transition-all"
                  onClick={() => setSelectedState(state)}
                  role="button"
                  aria-label={`Select ${state} caves`}
                >
                  <span className="text-xs font-semibold">
                    {state === 'maharashtra' && '🕳️ Maharashtra'}
                    {state === 'madhyapradesh' && '🕳️ Madhya Pradesh'}
                    {state === 'karnataka' && '🕳️ Karnataka'}
                    {state === 'tamilnadu' && '🕳️ Tamil Nadu'}
                    {state === 'andhrapradesh' && '🕳️ Andhra Pradesh'}
                  </span>
                </div>
              ))}
            </div>

            {/* State-wise Cave Details */}
            {selectedState && stateCaves[selectedState] ? (
              renderCaves(
                stateCaves[selectedState],
                selectedState.charAt(0).toUpperCase() + selectedState.slice(1)
              )
            ) : (
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 max-w-6xl mx-auto text-center">
                <p className="text-lg">Select a state above to view detailed cave information</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CavesArchaeologicalSitesPage;
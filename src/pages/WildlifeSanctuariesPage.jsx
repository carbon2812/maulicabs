import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Placeholder image for wildlife sanctuaries without an image
const fallbackImage = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop";

const WildlifeSanctuariesPage = () => {
  const [selectedState, setSelectedState] = useState(null);

  // Maharashtra Wildlife Sanctuaries
  const maharashtraWildlifeSanctuaries = [
    {
      id: 1,
      name: "Tadoba Andhari Tiger Reserve",
      image: fallbackImage,
      information: "Maharashtra's oldest and largest national park, known for its tiger population and diverse wildlife including leopards, sloth bears, and wild dogs.",
      bestTimeToVisit: "October to June",
      nearbyAttractions: ["Tadoba Lake", "Kolsa Gate", "Moharli Gate", "Wildlife Safari"],
      icon: "🐯"
    },
    {
      id: 2,
      name: "Melghat Tiger Reserve",
      image: fallbackImage,
      information: "Located in the Satpura Range, this reserve is known for its rugged terrain, diverse flora, and wildlife including tigers, leopards, and various bird species.",
      bestTimeToVisit: "October to June",
      nearbyAttractions: ["Gavilgad Fort", "Chikhaldara", "Semadoh", "Wildlife Safari"],
      icon: "🐯"
    },
    {
      id: 3,
      name: "Sahyadri Tiger Reserve",
      image: fallbackImage,
      information: "A biodiversity hotspot in the Western Ghats, home to tigers, leopards, and numerous endemic species of plants and animals.",
      bestTimeToVisit: "October to June",
      nearbyAttractions: ["Koyna Dam", "Chandoli National Park", "Radhanagari Wildlife Sanctuary", "Trekking"],
      icon: "🐯"
    },
    {
      id: 4,
      name: "Navegaon National Park",
      image: fallbackImage,
      information: "Known for its beautiful lake and diverse birdlife, this park is a paradise for bird watchers and nature lovers.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Navegaon Lake", "Bird Watching", "Boat Rides", "Nature Trails"],
      icon: "🐯"
    },
    {
      id: 5,
      name: "Bhimashankar Wildlife Sanctuary",
      image: fallbackImage,
      information: "Famous for the Indian Giant Squirrel and diverse flora, this sanctuary is located around the sacred Bhimashankar Temple.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Bhimashankar Temple", "Trekking Trails", "Bird Watching", "Mountain Views"],
      icon: "🐯"
    }
  ];

  // Karnataka Wildlife Sanctuaries
  const karnatakaWildlifeSanctuaries = [
    {
      id: 1,
      name: "Bandipur National Park",
      image: fallbackImage,
      information: "One of India's most famous tiger reserves, part of the Nilgiri Biosphere Reserve, known for its tiger population and diverse wildlife.",
      bestTimeToVisit: "October to May",
      nearbyAttractions: ["Wildlife Safari", "Mysore", "Ooty", "Mudumalai"],
      icon: "🐯"
    },
    {
      id: 2,
      name: "Nagarhole National Park",
      image: fallbackImage,
      information: "Also known as Rajiv Gandhi National Park, famous for its elephants, tigers, and diverse bird species.",
      bestTimeToVisit: "October to May",
      nearbyAttractions: ["Kabini River", "Wildlife Safari", "Bird Watching", "Nature Trails"],
      icon: "🐯"
    },
    {
      id: 3,
      name: "Bannerghatta National Park",
      image: fallbackImage,
      information: "Located near Bangalore, this park is famous for its lion and tiger safari, butterfly park, and rescue center.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Safari Park", "Butterfly Park", "Rescue Center", "Bangalore"],
      icon: "🐯"
    },
    {
      id: 4,
      name: "Dandeli Wildlife Sanctuary",
      image: fallbackImage,
      information: "Known for its black panthers, diverse birdlife, and adventure activities like river rafting.",
      bestTimeToVisit: "October to May",
      nearbyAttractions: ["Kali River", "River Rafting", "Bird Watching", "Adventure Sports"],
      icon: "🐯"
    }
  ];

  // Madhya Pradesh Wildlife Sanctuaries
  const madhyaPradeshWildlifeSanctuaries = [
    {
      id: 1,
      name: "Kanha National Park",
      image: fallbackImage,
      information: "One of India's most famous tiger reserves, known for its tiger population and the inspiration for Rudyard Kipling's 'The Jungle Book'.",
      bestTimeToVisit: "October to June",
      nearbyAttractions: ["Wildlife Safari", "Bamni Dadar", "Kanha Meadows", "Bird Watching"],
      icon: "🐯"
    },
    {
      id: 2,
      name: "Bandhavgarh National Park",
      image: fallbackImage,
      information: "Known for its high tiger density and ancient Bandhavgarh Fort, this park offers excellent wildlife viewing opportunities.",
      bestTimeToVisit: "October to June",
      nearbyAttractions: ["Bandhavgarh Fort", "Wildlife Safari", "Ancient Caves", "Bird Watching"],
      icon: "🐯"
    },
    {
      id: 3,
      name: "Pench National Park",
      image: fallbackImage,
      information: "Famous for its tiger population and diverse wildlife, this park inspired Kipling's 'The Jungle Book'.",
      bestTimeToVisit: "October to June",
      nearbyAttractions: ["Pench River", "Wildlife Safari", "Bird Watching", "Nature Trails"],
      icon: "🐯"
    },
    {
      id: 4,
      name: "Satpura National Park",
      image: fallbackImage,
      information: "Known for its unique walking safaris and diverse wildlife including tigers, leopards, and various bird species.",
      bestTimeToVisit: "October to June",
      nearbyAttractions: ["Walking Safari", "Boat Safari", "Bird Watching", "Nature Trails"],
      icon: "🐯"
    }
  ];

  // Kerala Wildlife Sanctuaries
  const keralaWildlifeSanctuaries = [
    {
      id: 1,
      name: "Periyar Wildlife Sanctuary",
      image: fallbackImage,
      information: "Famous for its elephant population and boat safaris on Periyar Lake, this sanctuary is located in the Western Ghats.",
      bestTimeToVisit: "October to June",
      nearbyAttractions: ["Periyar Lake", "Boat Safari", "Elephant Herds", "Spice Plantations"],
      icon: "🐯"
    },
    {
      id: 2,
      name: "Wayanad Wildlife Sanctuary",
      image: fallbackImage,
      information: "Part of the Nilgiri Biosphere Reserve, known for its elephants, tigers, and diverse flora and fauna.",
      bestTimeToVisit: "October to May",
      nearbyAttractions: ["Muthanga", "Tholpetty", "Kuruvadweep", "Trekking"],
      icon: "🐯"
    },
    {
      id: 3,
      name: "Eravikulam National Park",
      image: fallbackImage,
      information: "Famous for the endangered Nilgiri Tahr and beautiful rolling grasslands, this park is located near Munnar.",
      bestTimeToVisit: "September to November",
      nearbyAttractions: ["Anamudi Peak", "Nilgiri Tahr", "Grasslands", "Munnar"],
      icon: "🐯"
    }
  ];

  // Rajasthan Wildlife Sanctuaries
  const rajasthanWildlifeSanctuaries = [
    {
      id: 1,
      name: "Ranthambore National Park",
      image: fallbackImage,
      information: "One of India's most famous tiger reserves, known for its tiger population and the historic Ranthambore Fort.",
      bestTimeToVisit: "October to June",
      nearbyAttractions: ["Ranthambore Fort", "Wildlife Safari", "Jogi Mahal", "Padam Talao"],
      icon: "🐯"
    },
    {
      id: 2,
      name: "Sariska Tiger Reserve",
      image: fallbackImage,
      information: "Known for its tiger population and the historic Sariska Palace, this reserve offers excellent wildlife viewing.",
      bestTimeToVisit: "October to June",
      nearbyAttractions: ["Sariska Palace", "Wildlife Safari", "Ancient Temples", "Bird Watching"],
      icon: "🐯"
    },
    {
      id: 3,
      name: "Keoladeo National Park",
      image: fallbackImage,
      information: "A UNESCO World Heritage site, famous for its birdlife including migratory birds from Siberia and Central Asia.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Bird Watching", "Bharatpur", "Ancient Temples", "Nature Trails"],
      icon: "🐯"
    }
  ];

  // Map state to its wildlife sanctuaries array
  const stateWildlifeSanctuaries = {
    maharashtra: maharashtraWildlifeSanctuaries,
    karnataka: karnatakaWildlifeSanctuaries,
    madhyapradesh: madhyaPradeshWildlifeSanctuaries,
    kerala: keralaWildlifeSanctuaries,
    rajasthan: rajasthanWildlifeSanctuaries
  };

  // Render wildlife sanctuaries for the selected state
  const renderWildlifeSanctuaries = (sanctuaries, stateName) => (
    <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 max-w-6xl mx-auto text-left">
      <h2 className="text-3xl font-bold mb-6 text-center">{stateName} Wildlife Sanctuaries</h2>
      {sanctuaries.map((sanctuary) => (
        <div key={sanctuary.id} className="mb-8 border-b border-gray-300 pb-6">
          <h3 className="text-2xl font-semibold mb-3">{sanctuary.name} {sanctuary.icon}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <img
                src={sanctuary.image || fallbackImage}
                alt={sanctuary.name}
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
            <div>
              <p className="mb-3"><strong>Information:</strong> {sanctuary.information}</p>
              <p className="mb-3"><strong>Best Time to Visit:</strong> <span className="text-blue-600">{sanctuary.bestTimeToVisit}</span></p>
              <p className="mb-2"><strong>Nearby Attractions:</strong></p>
              <ul className="list-disc list-inside mb-4">
                {sanctuary.nearbyAttractions.length > 0 ? (
                  sanctuary.nearbyAttractions.map((attraction, index) => (
                    <li key={index}>{attraction}</li>
                  ))
                ) : (
                  <li>No attractions listed</li>
                )}
              </ul>
              <Link 
                to="/plan-your-visit" 
                state={{ destinationName: sanctuary.name, destinationData: sanctuary }}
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
            alt="Scenic wildlife backdrop"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-6 py-24">
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Wildlife Sanctuaries
            </h1>
            <p className="text-xl md:text-2xl mb-6 opacity-90">
              Discover diverse wildlife and natural habitats across India
            </p>

            {/* State-wise Categories Display */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {Object.keys(stateWildlifeSanctuaries).map((state) => (
                <div
                  key={state}
                  className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-3 py-1 cursor-pointer hover:bg-opacity-30 transition-all"
                  onClick={() => setSelectedState(state)}
                  role="button"
                  aria-label={`Select ${state} wildlife sanctuaries`}
                >
                  <span className="text-xs font-semibold">
                    {state === 'maharashtra' && '🐯 Maharashtra'}
                    {state === 'karnataka' && '🐯 Karnataka'}
                    {state === 'madhyapradesh' && '🐯 Madhya Pradesh'}
                    {state === 'kerala' && '🐯 Kerala'}
                    {state === 'rajasthan' && '🐯 Rajasthan'}
                  </span>
                </div>
              ))}
            </div>

            {/* State-wise Wildlife Sanctuary Details */}
            {selectedState && stateWildlifeSanctuaries[selectedState] ? (
              renderWildlifeSanctuaries(
                stateWildlifeSanctuaries[selectedState],
                selectedState.charAt(0).toUpperCase() + selectedState.slice(1)
              )
            ) : (
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 max-w-6xl mx-auto text-center">
                <p className="text-lg">Select a state above to view detailed wildlife sanctuary information</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WildlifeSanctuariesPage;

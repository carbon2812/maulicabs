import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Placeholder image for natural wonders without an image
const fallbackImage = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop";

const NaturalWondersPage = () => {
  const [selectedState, setSelectedState] = useState(null);

  // Maharashtra Natural Wonders
  const maharashtraNaturalWonders = [
    {
      id: 1,
      name: "Kaas Plateau",
      image: fallbackImage,
      information: "Known as the 'Valley of Flowers of Maharashtra', this UNESCO World Heritage site is famous for its seasonal wildflowers and biodiversity.",
      bestTimeToVisit: "August to October",
      nearbyAttractions: ["Kaas Lake", "Vajrai Waterfall", "Thoseghar Waterfalls", "Satara"],
      icon: "🌸"
    },
    {
      id: 2,
      name: "Lonar Crater Lake",
      image: fallbackImage,
      information: "A unique saline soda lake formed by a meteorite impact 50,000 years ago. One of only four hyper-velocity impact craters in basaltic rock.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Lonar Temple", "Gomukh Temple", "Daitya Sudan Temple", "Wildlife"],
      icon: "🌊"
    },
    {
      id: 3,
      name: "Ajinkyatara Fort",
      image: fallbackImage,
      information: "A hill fort in Satara district offering panoramic views of the surrounding landscape and the confluence of seven hills.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Satara City", "Seven Hills", "Panoramic Views", "Historical Sites"],
      icon: "🏔️"
    },
    {
      id: 4,
      name: "Harishchandragad",
      image: fallbackImage,
      information: "A hill fort in the Western Ghats known for its unique rock formations, ancient temples, and breathtaking views.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Kedareshwar Cave", "Konkan Kada", "Taramati Peak", "Trekking"],
      icon: "🏔️"
    },
    {
      id: 5,
      name: "Malshej Ghat",
      image: fallbackImage,
      information: "A mountain pass in the Western Ghats famous for its waterfalls, misty landscapes, and migratory flamingos.",
      bestTimeToVisit: "July to September",
      nearbyAttractions: ["Malshej Falls", "Harishchandragad", "Flamingo Watching", "Waterfalls"],
      icon: "🌊"
    }
  ];

  // Kerala Natural Wonders
  const keralaNaturalWonders = [
    {
      id: 1,
      name: "Athirappilly Falls",
      image: fallbackImage,
      information: "Known as the 'Niagara of India', these spectacular waterfalls cascade down from a height of 80 feet.",
      bestTimeToVisit: "June to September",
      nearbyAttractions: ["Vazhachal Falls", "Sholayar Dam", "Wildlife Sanctuary", "Trekking"],
      icon: "🌊"
    },
    {
      id: 2,
      name: "Kumarakom Backwaters",
      image: fallbackImage,
      information: "A network of interconnected canals, rivers, and lakes forming a unique ecosystem and a popular tourist destination.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Houseboat Cruises", "Bird Sanctuary", "Kerala Cuisine", "Ayurveda"],
      icon: "🚣"
    },
    {
      id: 3,
      name: "Silent Valley National Park",
      image: fallbackImage,
      information: "A pristine rainforest known for its biodiversity and the rare Lion-tailed Macaque.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Rainforest Trekking", "Wildlife Watching", "Bird Watching", "Nature Trails"],
      icon: "🌿"
    },
    {
      id: 4,
      name: "Munnar Tea Gardens",
      image: fallbackImage,
      information: "Rolling hills covered with tea plantations creating a mesmerizing green landscape.",
      bestTimeToVisit: "September to May",
      nearbyAttractions: ["Tea Museum", "Eravikulam National Park", "Anamudi Peak", "Tea Factory"],
      icon: "🍃"
    }
  ];

  // Himachal Pradesh Natural Wonders
  const himachalPradeshNaturalWonders = [
    {
      id: 1,
      name: "Spiti Valley",
      image: fallbackImage,
      information: "A cold desert mountain valley known for its stark landscapes, ancient monasteries, and unique culture.",
      bestTimeToVisit: "June to September",
      nearbyAttractions: ["Key Monastery", "Chandratal Lake", "Kibber Village", "Pin Valley"],
      icon: "🏔️"
    },
    {
      id: 2,
      name: "Rohtang Pass",
      image: fallbackImage,
      information: "A high mountain pass offering spectacular views of glaciers, peaks, and valleys.",
      bestTimeToVisit: "May to November",
      nearbyAttractions: ["Snow Activities", "Mountain Views", "Adventure Sports", "Photography"],
      icon: "🏔️"
    },
    {
      id: 3,
      name: "Chandratal Lake",
      image: fallbackImage,
      information: "A crescent-shaped lake at an altitude of 4,300 meters, known for its crystal-clear waters and stunning reflections.",
      bestTimeToVisit: "June to September",
      nearbyAttractions: ["Camping", "Trekking", "Photography", "Stargazing"],
      icon: "🌊"
    },
    {
      id: 4,
      name: "Great Himalayan National Park",
      image: fallbackImage,
      information: "A UNESCO World Heritage site known for its biodiversity and pristine mountain ecosystems.",
      bestTimeToVisit: "April to October",
      nearbyAttractions: ["Trekking", "Wildlife Watching", "Bird Watching", "Nature Trails"],
      icon: "🏔️"
    }
  ];

  // Uttarakhand Natural Wonders
  const uttarakhandNaturalWonders = [
    {
      id: 1,
      name: "Valley of Flowers",
      image: fallbackImage,
      information: "A UNESCO World Heritage site famous for its meadows of endemic alpine flowers and stunning natural beauty.",
      bestTimeToVisit: "July to September",
      nearbyAttractions: ["Hemkund Sahib", "Trekking", "Wildflowers", "Mountain Views"],
      icon: "🌸"
    },
    {
      id: 2,
      name: "Kedarnath Temple",
      image: fallbackImage,
      information: "One of the holiest Hindu temples, located at an altitude of 3,583 meters amidst stunning mountain scenery.",
      bestTimeToVisit: "May to June, September to October",
      nearbyAttractions: ["Temple Complex", "Mountain Views", "Trekking", "Spiritual Experience"],
      icon: "🕉️"
    },
    {
      id: 3,
      name: "Nanda Devi National Park",
      image: fallbackImage,
      information: "A UNESCO World Heritage site surrounding India's second-highest peak, known for its pristine beauty.",
      bestTimeToVisit: "May to October",
      nearbyAttractions: ["Nanda Devi Peak", "Wildlife", "Trekking", "Mountain Views"],
      icon: "🏔️"
    },
    {
      id: 4,
      name: "Gangotri Glacier",
      image: fallbackImage,
      information: "The source of the sacred Ganges River, this glacier is a major pilgrimage site and natural wonder.",
      bestTimeToVisit: "May to October",
      nearbyAttractions: ["Gangotri Temple", "Gaumukh", "Trekking", "Pilgrimage"],
      icon: "🏔️"
    }
  ];

  // Karnataka Natural Wonders
  const karnatakaNaturalWonders = [
    {
      id: 1,
      name: "Jog Falls",
      image: fallbackImage,
      information: "One of India's highest waterfalls, plunging 253 meters in four distinct cascades.",
      bestTimeToVisit: "July to January",
      nearbyAttractions: ["Sharavathi River", "Linganamakki Dam", "Trekking", "Photography"],
      icon: "🌊"
    },
    {
      id: 2,
      name: "Coorg Coffee Estates",
      image: fallbackImage,
      information: "Known as the 'Scotland of India', famous for its coffee plantations and misty hills.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Coffee Plantations", "Raja's Seat", "Abbey Falls", "Trekking"],
      icon: "☕"
    },
    {
      id: 3,
      name: "Agumbe Rainforest",
      image: fallbackImage,
      information: "Known as the 'Cherrapunji of the South' due to heavy rainfall, famous for its biodiversity and sunset views.",
      bestTimeToVisit: "October to May",
      nearbyAttractions: ["Sunset Point", "Rainforest Trekking", "Wildlife", "Bird Watching"],
      icon: "🌿"
    },
    {
      id: 4,
      name: "Kudremukh National Park",
      image: fallbackImage,
      information: "A mountain range and national park known for its unique horse-face shaped peak and biodiversity.",
      bestTimeToVisit: "October to May",
      nearbyAttractions: ["Kudremukh Peak", "Trekking", "Wildlife", "Mountain Views"],
      icon: "🏔️"
    }
  ];

  // Map state to its natural wonders array
  const stateNaturalWonders = {
    maharashtra: maharashtraNaturalWonders,
    kerala: keralaNaturalWonders,
    himachalpradesh: himachalPradeshNaturalWonders,
    uttarakhand: uttarakhandNaturalWonders,
    karnataka: karnatakaNaturalWonders
  };

  // Render natural wonders for the selected state
  const renderNaturalWonders = (wonders, stateName) => (
    <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 max-w-6xl mx-auto text-left">
      <h2 className="text-3xl font-bold mb-6 text-center">{stateName} Natural Wonders</h2>
      {wonders.map((wonder) => (
        <div key={wonder.id} className="mb-8 border-b border-gray-300 pb-6">
          <h3 className="text-2xl font-semibold mb-3">{wonder.name} {wonder.icon}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <img
                src={wonder.image || fallbackImage}
                alt={wonder.name}
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
            <div>
              <p className="mb-3"><strong>Information:</strong> {wonder.information}</p>
              <p className="mb-3"><strong>Best Time to Visit:</strong> <span className="text-blue-600">{wonder.bestTimeToVisit}</span></p>
              <p className="mb-2"><strong>Nearby Attractions:</strong></p>
              <ul className="list-disc list-inside mb-4">
                {wonder.nearbyAttractions.length > 0 ? (
                  wonder.nearbyAttractions.map((attraction, index) => (
                    <li key={index}>{attraction}</li>
                  ))
                ) : (
                  <li>No attractions listed</li>
                )}
              </ul>
              <Link 
                to="/plan-your-visit" 
                state={{ destinationName: wonder.name, destinationData: wonder }}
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
            alt="Scenic natural wonders backdrop"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-6 py-24">
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Natural Wonders of India
            </h1>
            <p className="text-xl md:text-2xl mb-6 opacity-90">
              Discover breathtaking natural landscapes and wonders across India
            </p>

            {/* State-wise Categories Display */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {Object.keys(stateNaturalWonders).map((state) => (
                <div
                  key={state}
                  className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-3 py-1 cursor-pointer hover:bg-opacity-30 transition-all"
                  onClick={() => setSelectedState(state)}
                  role="button"
                  aria-label={`Select ${state} natural wonders`}
                >
                  <span className="text-xs font-semibold">
                    {state === 'maharashtra' && '🌸 Maharashtra'}
                    {state === 'kerala' && '🌿 Kerala'}
                    {state === 'himachalpradesh' && '🏔️ Himachal Pradesh'}
                    {state === 'uttarakhand' && '🏔️ Uttarakhand'}
                    {state === 'karnataka' && '🌊 Karnataka'}
                  </span>
                </div>
              ))}
            </div>

            {/* State-wise Natural Wonder Details */}
            {selectedState && stateNaturalWonders[selectedState] ? (
              renderNaturalWonders(
                stateNaturalWonders[selectedState],
                selectedState.charAt(0).toUpperCase() + selectedState.slice(1)
              )
            ) : (
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 max-w-6xl mx-auto text-center">
                <p className="text-lg">Select a state above to view detailed natural wonder information</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NaturalWondersPage;
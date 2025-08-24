import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Placeholder image for beaches without an image
const fallbackImage = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=300&fit=crop";

const BeachesPage = () => {
  const [selectedState, setSelectedState] = useState(null);

  // Maharashtra Beaches
  const maharashtraBeaches = [
    {
      id: 1,
      name: "Juhu Beach",
      image: fallbackImage,
      information: "One of Mumbai's most famous beaches, known for its street food, horse riding, and beautiful sunsets. Popular among locals and tourists alike.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Juhu Chowpatty", "ISKCON Temple", "Prithvi Theatre", "Linking Road"],
      icon: "🏖️"
    },
    {
      id: 2,
      name: "Ganpatipule Beach",
      image: fallbackImage,
      information: "A pristine beach with the famous Ganpatipule Temple. Known for its white sand, clear waters, and spiritual significance.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Ganpatipule Temple", "Malgund", "Ratnagiri Fort", "Jaigad Fort"],
      icon: "🏖️"
    },
    {
      id: 3,
      name: "Tarkarli Beach",
      image: fallbackImage,
      information: "Famous for its white sand and clear waters, perfect for scuba diving and water sports. Known as the 'Goa of Maharashtra'.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Sindhudurg Fort", "Malvan", "Scuba Diving", "Water Sports"],
      icon: "🏖️"
    },
    {
      id: 4,
      name: "Alibaug Beach",
      image: fallbackImage,
      information: "A popular weekend getaway from Mumbai, known for its clean beaches, forts, and water sports activities.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Kolaba Fort", "Murud-Janjira Fort", "Kashid Beach", "Nagaon Beach"],
      icon: "🏖️"
    },
    {
      id: 5,
      name: "Kashid Beach",
      image: fallbackImage,
      information: "A beautiful beach with white sand and blue waters, perfect for swimming and water sports. Popular for weekend trips.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Phansad Wildlife Sanctuary", "Murud-Janjira Fort", "Alibaug", "Water Sports"],
      icon: "🏖️"
    }
  ];

  // Goa Beaches
  const goaBeaches = [
    {
      id: 1,
      name: "Calangute Beach",
      image: fallbackImage,
      information: "Known as the 'Queen of Beaches', Calangute is Goa's largest and most popular beach with water sports and vibrant nightlife.",
      bestTimeToVisit: "November to March",
      nearbyAttractions: ["Baga Beach", "Anjuna Beach", "Chapora Fort", "Water Sports"],
      icon: "🏖️"
    },
    {
      id: 2,
      name: "Baga Beach",
      image: fallbackImage,
      information: "Famous for its water sports, nightlife, and seafood. A perfect blend of adventure and relaxation.",
      bestTimeToVisit: "November to March",
      nearbyAttractions: ["Calangute Beach", "Anjuna Beach", "Chapora Fort", "Water Sports"],
      icon: "🏖️"
    },
    {
      id: 3,
      name: "Anjuna Beach",
      image: fallbackImage,
      information: "Known for its Wednesday flea market, hippie culture, and beautiful cliffs. Popular among backpackers.",
      bestTimeToVisit: "November to March",
      nearbyAttractions: ["Wednesday Flea Market", "Chapora Fort", "Vagator Beach", "Nightclubs"],
      icon: "🏖️"
    },
    {
      id: 4,
      name: "Palolem Beach",
      image: fallbackImage,
      information: "A crescent-shaped beach in South Goa known for its tranquility, dolphin spotting, and beautiful sunsets.",
      bestTimeToVisit: "November to March",
      nearbyAttractions: ["Dolphin Spotting", "Butterfly Beach", "Agonda Beach", "Silent Discos"],
      icon: "🏖️"
    },
    {
      id: 5,
      name: "Vagator Beach",
      image: fallbackImage,
      information: "Known for its dramatic red cliffs, scenic beauty, and laid-back atmosphere. Popular for photography.",
      bestTimeToVisit: "November to March",
      nearbyAttractions: ["Chapora Fort", "Anjuna Beach", "Ozran Beach", "Sunset Views"],
      icon: "🏖️"
    }
  ];

  // Kerala Beaches
  const keralaBeaches = [
    {
      id: 1,
      name: "Kovalam Beach",
      image: fallbackImage,
      information: "Famous for its crescent-shaped beaches, lighthouse, and Ayurvedic treatments. A perfect wellness destination.",
      bestTimeToVisit: "September to March",
      nearbyAttractions: ["Kovalam Lighthouse", "Vizhinjam", "Ayurvedic Centers", "Water Sports"],
      icon: "🏖️"
    },
    {
      id: 2,
      name: "Varkala Beach",
      image: fallbackImage,
      information: "Known for its dramatic cliffs, mineral springs, and spiritual atmosphere. Popular among yoga enthusiasts.",
      bestTimeToVisit: "September to March",
      nearbyAttractions: ["Varkala Cliff", "Papanasam Beach", "Yoga Centers", "Mineral Springs"],
      icon: "🏖️"
    },
    {
      id: 3,
      name: "Marari Beach",
      image: fallbackImage,
      information: "A pristine beach known for its tranquility, traditional fishing villages, and luxury resorts.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Marari Fishing Village", "Alleppey", "Backwaters", "Luxury Resorts"],
      icon: "🏖️"
    },
    {
      id: 4,
      name: "Cherai Beach",
      image: fallbackImage,
      information: "Known as the 'Princess of the Arabian Sea', famous for its golden sand and dolphin spotting.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Dolphin Spotting", "Cherai Gowreeshwara Temple", "Kochi", "Backwaters"],
      icon: "🏖️"
    }
  ];

  // Karnataka Beaches
  const karnatakaBeaches = [
    {
      id: 1,
      name: "Gokarna Beach",
      image: fallbackImage,
      information: "A spiritual beach town known for its temples, pristine beaches, and laid-back atmosphere. Popular among backpackers.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Mahabaleshwar Temple", "Om Beach", "Kudle Beach", "Half Moon Beach"],
      icon: "🏖️"
    },
    {
      id: 2,
      name: "Om Beach",
      image: fallbackImage,
      information: "Named for its Om-shaped shoreline, famous for water sports, dolphin spotting, and beautiful sunsets.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Gokarna", "Kudle Beach", "Water Sports", "Dolphin Spotting"],
      icon: "🏖️"
    },
    {
      id: 3,
      name: "Malpe Beach",
      image: fallbackImage,
      information: "A pristine beach with golden sand, known for its cleanliness and water sports activities.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["St. Mary's Island", "Udupi", "Malpe Port", "Water Sports"],
      icon: "🏖️"
    },
    {
      id: 4,
      name: "Mangalore Beach",
      image: fallbackImage,
      information: "A beautiful beach with clean sand and clear waters, perfect for swimming and water sports.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Mangalore Port", "Pilikula Nisarga Dhama", "Kadri Park", "Water Sports"],
      icon: "🏖️"
    }
  ];

  // Tamil Nadu Beaches
  const tamilNaduBeaches = [
    {
      id: 1,
      name: "Marina Beach",
      image: fallbackImage,
      information: "The second longest urban beach in the world, famous for its promenade, statues, and cultural significance.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Marina Promenade", "Fort St. George", "San Thome Basilica", "Aquarium"],
      icon: "🏖️"
    },
    {
      id: 2,
      name: "Kanyakumari Beach",
      image: fallbackImage,
      information: "The southernmost tip of India, famous for its sunrise and sunset views, and the Vivekananda Rock Memorial.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Vivekananda Rock Memorial", "Thiruvalluvar Statue", "Sunrise Point", "Sunset Point"],
      icon: "🏖️"
    },
    {
      id: 3,
      name: "Rameshwaram Beach",
      image: fallbackImage,
      information: "A sacred beach known for its religious significance, coral reefs, and beautiful sunsets.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Ramanathaswamy Temple", "Dhanushkodi", "Coral Reefs", "Pamban Bridge"],
      icon: "🏖️"
    },
    {
      id: 4,
      name: "Mahabalipuram Beach",
      image: fallbackImage,
      information: "Famous for its ancient temples, rock carvings, and beautiful beach. A UNESCO World Heritage site.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Shore Temple", "Five Rathas", "Arjuna's Penance", "Rock Carvings"],
      icon: "🏖️"
    }
  ];

  // Map state to its beaches array
  const stateBeaches = {
    maharashtra: maharashtraBeaches,
    goa: goaBeaches,
    kerala: keralaBeaches,
    karnataka: karnatakaBeaches,
    tamilnadu: tamilNaduBeaches
  };

  // Render beaches for the selected state
  const renderBeaches = (beaches, stateName) => (
    <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 max-w-6xl mx-auto text-left">
      <h2 className="text-3xl font-bold mb-6 text-center">{stateName} Beaches</h2>
      {beaches.map((beach) => (
        <div key={beach.id} className="mb-8 border-b border-gray-300 pb-6">
          <h3 className="text-2xl font-semibold mb-3">{beach.name} {beach.icon}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <img
                src={beach.image || fallbackImage}
                alt={beach.name}
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
            <div>
              <p className="mb-3"><strong>Information:</strong> {beach.information}</p>
              <p className="mb-3"><strong>Best Time to Visit:</strong> <span className="text-blue-600">{beach.bestTimeToVisit}</span></p>
              <p className="mb-2"><strong>Nearby Attractions:</strong></p>
              <ul className="list-disc list-inside mb-4">
                {beach.nearbyAttractions.length > 0 ? (
                  beach.nearbyAttractions.map((attraction, index) => (
                    <li key={index}>{attraction}</li>
                  ))
                ) : (
                  <li>No attractions listed</li>
                )}
              </ul>
              <Link 
                to="/plan-your-visit" 
                state={{ destinationName: beach.name, destinationData: beach }}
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
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=600&fit=crop"
            alt="Scenic beach backdrop"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-6 py-24">
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Indian Beaches
            </h1>
            <p className="text-xl md:text-2xl mb-6 opacity-90">
              Discover pristine beaches across all Indian states
            </p>

            {/* State-wise Categories Display */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {Object.keys(stateBeaches).map((state) => (
                <div
                  key={state}
                  className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-3 py-1 cursor-pointer hover:bg-opacity-30 transition-all"
                  onClick={() => setSelectedState(state)}
                  role="button"
                  aria-label={`Select ${state} beaches`}
                >
                  <span className="text-xs font-semibold">
                    {state === 'maharashtra' && '🏖️ Maharashtra'}
                    {state === 'goa' && '🌊 Goa'}
                    {state === 'kerala' && '🌴 Kerala'}
                    {state === 'karnataka' && '🏖️ Karnataka'}
                    {state === 'tamilnadu' && '🌊 Tamil Nadu'}
                  </span>
                </div>
              ))}
            </div>

            {/* State-wise Beach Details */}
            {selectedState && stateBeaches[selectedState] ? (
              renderBeaches(
                stateBeaches[selectedState],
                selectedState.charAt(0).toUpperCase() + selectedState.slice(1)
              )
            ) : (
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 max-w-6xl mx-auto text-center">
                <p className="text-lg">Select a state above to view detailed beach information</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeachesPage;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Placeholder image for adventure trekking sites without an image
const fallbackImage = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop";

const AdventureTrekkingPage = () => {
  const [selectedState, setSelectedState] = useState(null);

  // Maharashtra Adventure Trekking
  const maharashtraAdventureTrekking = [
    {
      id: 1,
      name: "Kalsubai Peak",
      image: fallbackImage,
      information: "The highest peak in Maharashtra at 1,646 meters, offering challenging trekking routes and panoramic views of the Western Ghats.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Kalsubai Temple", "Bari Village", "Ratangad Fort", "Mountain Views"],
      icon: "🏔️"
    },
    {
      id: 2,
      name: "Harishchandragad Trek",
      image: fallbackImage,
      information: "A challenging trek to an ancient hill fort known for its unique rock formations, caves, and breathtaking views.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Kedareshwar Cave", "Konkan Kada", "Taramati Peak", "Ancient Temples"],
      icon: "🏔️"
    },
    {
      id: 3,
      name: "Sandhan Valley",
      image: fallbackImage,
      information: "Known as the 'Valley of Shadows', this canyon trek involves rappelling, rock climbing, and water activities.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Ratangad Fort", "Bhandardara", "Wilson Dam", "Adventure Sports"],
      icon: "🏔️"
    },
    {
      id: 4,
      name: "Andharban Trek",
      image: fallbackImage,
      information: "A dense forest trek through the Western Ghats, known for its biodiversity and challenging terrain.",
      bestTimeToVisit: "June to September",
      nearbyAttractions: ["Tamhini Ghat", "Mulshi Dam", "Forest Trails", "Wildlife"],
      icon: "🌿"
    },
    {
      id: 5,
      name: "Rajmachi Trek",
      image: fallbackImage,
      information: "A popular trek to ancient forts with beautiful views of the Sahyadri mountains and the Ulhas River.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Manaranjan Fort", "Shrivardhan Fort", "Ulhas River", "Mountain Views"],
      icon: "🏔️"
    }
  ];

  // Himachal Pradesh Adventure Trekking
  const himachalPradeshAdventureTrekking = [
    {
      id: 1,
      name: "Triund Trek",
      image: fallbackImage,
      information: "A popular trek near Dharamshala offering stunning views of the Dhauladhar range and Kangra Valley.",
      bestTimeToVisit: "March to June, September to November",
      nearbyAttractions: ["Dharamshala", "McLeod Ganj", "Bhagsu Waterfall", "Mountain Views"],
      icon: "🏔️"
    },
    {
      id: 2,
      name: "Beas Kund Trek",
      image: fallbackImage,
      information: "A high-altitude trek to the source of the Beas River, offering spectacular views of surrounding peaks.",
      bestTimeToVisit: "June to September",
      nearbyAttractions: ["Solang Valley", "Manali", "Mountain Views", "Glacier Lake"],
      icon: "🏔️"
    },
    {
      id: 3,
      name: "Hampta Pass Trek",
      image: fallbackImage,
      information: "A challenging trek crossing from Kullu Valley to Lahaul Valley, offering diverse landscapes and stunning views.",
      bestTimeToVisit: "June to September",
      nearbyAttractions: ["Chandratal Lake", "Spiti Valley", "Mountain Pass", "Alpine Meadows"],
      icon: "🏔️"
    },
    {
      id: 4,
      name: "Pin Parvati Pass Trek",
      image: fallbackImage,
      information: "One of the most challenging treks in the Himalayas, crossing from Parvati Valley to Pin Valley.",
      bestTimeToVisit: "July to September",
      nearbyAttractions: ["Spiti Valley", "Pin Valley", "High Altitude", "Mountain Pass"],
      icon: "🏔️"
    }
  ];

  // Uttarakhand Adventure Trekking
  const uttarakhandAdventureTrekking = [
    {
      id: 1,
      name: "Valley of Flowers Trek",
      image: fallbackImage,
      information: "A beautiful trek through alpine meadows filled with endemic flowers, ending at the stunning Valley of Flowers.",
      bestTimeToVisit: "July to September",
      nearbyAttractions: ["Hemkund Sahib", "Wildflowers", "Mountain Views", "Alpine Meadows"],
      icon: "🌸"
    },
    {
      id: 2,
      name: "Kedarnath Trek",
      image: fallbackImage,
      information: "A spiritual trek to one of the holiest Hindu temples, located at an altitude of 3,583 meters.",
      bestTimeToVisit: "May to June, September to October",
      nearbyAttractions: ["Kedarnath Temple", "Mountain Views", "Spiritual Experience", "Alpine Scenery"],
      icon: "🕉️"
    },
    {
      id: 3,
      name: "Roopkund Trek",
      image: fallbackImage,
      information: "A mysterious trek to a glacial lake known for human skeletons, offering stunning views of the Himalayas.",
      bestTimeToVisit: "May to June, September to October",
      nearbyAttractions: ["Skeleton Lake", "Mountain Views", "Alpine Meadows", "Mystery"],
      icon: "🏔️"
    },
    {
      id: 4,
      name: "Chopta Tungnath Trek",
      image: fallbackImage,
      information: "A moderate trek to the highest Shiva temple in the world, offering panoramic views of the Himalayas.",
      bestTimeToVisit: "April to June, September to November",
      nearbyAttractions: ["Tungnath Temple", "Chandrashila Peak", "Mountain Views", "Alpine Meadows"],
      icon: "🏔️"
    }
  ];

  // Karnataka Adventure Trekking
  const karnatakaAdventureTrekking = [
    {
      id: 1,
      name: "Kodachadri Trek",
      image: fallbackImage,
      information: "A challenging trek to a mountain peak in the Western Ghats, known for its biodiversity and stunning views.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Kodachadri Temple", "Mountain Views", "Western Ghats", "Biodiversity"],
      icon: "🏔️"
    },
    {
      id: 2,
      name: "Kumara Parvatha Trek",
      image: fallbackImage,
      information: "One of the most challenging treks in Karnataka, offering spectacular views of the Western Ghats.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Mountain Peak", "Western Ghats", "Forest Trails", "Mountain Views"],
      icon: "🏔️"
    },
    {
      id: 3,
      name: "Tadiandamol Trek",
      image: fallbackImage,
      information: "The highest peak in Coorg, offering beautiful views of coffee plantations and the Western Ghats.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Coffee Plantations", "Mountain Views", "Western Ghats", "Coorg"],
      icon: "🏔️"
    },
    {
      id: 4,
      name: "Mullayanagiri Trek",
      image: fallbackImage,
      information: "The highest peak in Karnataka, offering challenging trekking routes and panoramic views.",
      bestTimeToVisit: "October to March",
      nearbyAttractions: ["Mountain Peak", "Chikmagalur", "Coffee Estates", "Mountain Views"],
      icon: "🏔️"
    }
  ];

  // Sikkim Adventure Trekking
  const sikkimAdventureTrekking = [
    {
      id: 1,
      name: "Goecha La Trek",
      image: fallbackImage,
      information: "A challenging trek offering close views of Kanchenjunga, the third highest peak in the world.",
      bestTimeToVisit: "March to May, September to November",
      nearbyAttractions: ["Kanchenjunga Views", "Alpine Meadows", "Mountain Pass", "Glacier Views"],
      icon: "🏔️"
    },
    {
      id: 2,
      name: "Dzongri Trek",
      image: fallbackImage,
      information: "A moderate trek offering spectacular views of the Kanchenjunga range and surrounding peaks.",
      bestTimeToVisit: "March to May, September to November",
      nearbyAttractions: ["Mountain Views", "Alpine Meadows", "Rhododendron Forests", "Wildlife"],
      icon: "🏔️"
    },
    {
      id: 3,
      name: "Singalila Ridge Trek",
      image: fallbackImage,
      information: "A ridge trek offering panoramic views of the Eastern Himalayas and Kanchenjunga.",
      bestTimeToVisit: "March to May, September to November",
      nearbyAttractions: ["Mountain Views", "Ridge Walk", "Alpine Meadows", "Himalayan Views"],
      icon: "🏔️"
    }
  ];

  // Map state to its adventure trekking array
  const stateAdventureTrekking = {
    maharashtra: maharashtraAdventureTrekking,
    himachalpradesh: himachalPradeshAdventureTrekking,
    uttarakhand: uttarakhandAdventureTrekking,
    karnataka: karnatakaAdventureTrekking,
    sikkim: sikkimAdventureTrekking
  };

  // Render adventure trekking for the selected state
  const renderAdventureTrekking = (treks, stateName) => (
    <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 max-w-6xl mx-auto text-left">
      <h2 className="text-3xl font-bold mb-6 text-center">{stateName} Adventure & Trekking</h2>
      {treks.map((trek) => (
        <div key={trek.id} className="mb-8 border-b border-gray-300 pb-6">
          <h3 className="text-2xl font-semibold mb-3">{trek.name} {trek.icon}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <img
                src={trek.image || fallbackImage}
                alt={trek.name}
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
            <div>
              <p className="mb-3"><strong>Information:</strong> {trek.information}</p>
              <p className="mb-3"><strong>Best Time to Visit:</strong> <span className="text-blue-600">{trek.bestTimeToVisit}</span></p>
              <p className="mb-2"><strong>Nearby Attractions:</strong></p>
              <ul className="list-disc list-inside mb-4">
                {trek.nearbyAttractions.length > 0 ? (
                  trek.nearbyAttractions.map((attraction, index) => (
                    <li key={index}>{attraction}</li>
                  ))
                ) : (
                  <li>No attractions listed</li>
                )}
              </ul>
              <Link 
                to="/plan-your-visit" 
                state={{ destinationName: trek.name, destinationData: trek }}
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
            alt="Scenic adventure trekking backdrop"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-6 py-24">
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Adventure & Trekking
            </h1>
            <p className="text-xl md:text-2xl mb-6 opacity-90">
              Discover thrilling adventure destinations and trekking routes across India
            </p>

            {/* State-wise Categories Display */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {Object.keys(stateAdventureTrekking).map((state) => (
                <div
                  key={state}
                  className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-3 py-1 cursor-pointer hover:bg-opacity-30 transition-all"
                  onClick={() => setSelectedState(state)}
                  role="button"
                  aria-label={`Select ${state} adventure trekking`}
                >
                  <span className="text-xs font-semibold">
                    {state === 'maharashtra' && '🏔️ Maharashtra'}
                    {state === 'himachalpradesh' && '🏔️ Himachal Pradesh'}
                    {state === 'uttarakhand' && '🏔️ Uttarakhand'}
                    {state === 'karnataka' && '🏔️ Karnataka'}
                    {state === 'sikkim' && '🏔️ Sikkim'}
                  </span>
                </div>
              ))}
            </div>

            {/* State-wise Adventure Trekking Details */}
            {selectedState && stateAdventureTrekking[selectedState] ? (
              renderAdventureTrekking(
                stateAdventureTrekking[selectedState],
                selectedState.charAt(0).toUpperCase() + selectedState.slice(1)
              )
            ) : (
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 max-w-6xl mx-auto text-center">
                <p className="text-lg">Select a state above to view detailed adventure trekking information</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdventureTrekkingPage;
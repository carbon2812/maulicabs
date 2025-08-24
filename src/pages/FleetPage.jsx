import React, { useState } from 'react';

const fleetData = [
  {
    name: 'Aura',
    icon: '🚗',
    seating: '4',
    perKm: '₹18',
    extraHr: '₹150',
    nightHalt: '₹250',
    images: [
      '/assets/vehicles/aura1.jpeg',
      '/assets/vehicles/aura2.jpg',
      '/assets/vehicles/aura3.png',
      '/assets/vehicles/aura4.jpg'
    ]
  },
  {
    name: 'Swift Dzire',
    icon: '🚗',
    seating: '4',
    perKm: '₹12',
    extraHr: '₹150',
    nightHalt: '₹250',
    images: [
      '/assets/vehicles/dezire1.jpg',
      '/assets/vehicles/dezire2.jpg',
      '/assets/vehicles/dezire3.jpg',
      '/assets/vehicles/dezire4.jpg',
      '/assets/vehicles/dezire5.jpg'
    ]
  },
  {
    name: 'Toyota Etios',
    icon: '🚗',
    seating: '4',
    perKm: '₹18',
    extraHr: '₹150',
    nightHalt: '₹250',
    images: [
      '/assets/vehicles/etios1.png',
      '/assets/vehicles/etios2.jpg',
      '/assets/vehicles/etios3.jpg',
      '/assets/vehicles/etios4.jpg'
    ]
  },
  {
    name: 'Ertiga',
    icon: '🚙',
    seating: '6 + 1',
    perKm: '₹15',
    extraHr: '₹150',
    nightHalt: '₹250',
    images: [
      '/assets/vehicles/ertiga1.png',
      '/assets/vehicles/ertiga2.jpg',
      '/assets/vehicles/ertiga3.jpg',
      '/assets/vehicles/ertiga4.jpg'
    ]
  },
  {
    name: 'Innova Crysta',
    icon: '🚙',
    seating: '6 + 1',
    perKm: '₹20',
    extraHr: '₹150',
    nightHalt: '₹250',
    images: [
      '/assets/vehicles/innovai1.jpeg',
      '/assets/vehicles/innovai2.jpeg',
      '/assets/vehicles/innovai3.jpeg',
      '/assets/vehicles/innovai4.png',
      '/assets/vehicles/innovai5.jpg'
    ]
  },
  {
    name: 'Kia Carens',
    icon: '🚙',
    seating: '6 + 1',
    perKm: '₹17',
    extraHr: '₹150',
    nightHalt: '₹250',
    images: [
      '/assets/vehicles/carrens.jpg',
      '/assets/vehicles/carrens2.jpg',
      '/assets/vehicles/carrens3.jpg',
      '/assets/vehicles/carrens4.jpg'
    ]
  },
  {
    name: 'Innova Cab',
    icon: '🚙',
    seating: '6 + 1',
    perKm: '₹18',
    extraHr: '₹150',
    nightHalt: '₹250',
    images: [
      '/assets/vehicles/iinnovacab.png'
    ]
  },
  {
    name: 'Tempo Traveller',
    icon: '🚐',
    seating: '17',
    perKm: '₹25',
    extraHr: '₹150',
    nightHalt: '₹500',
    images: [
      '/assets/vehicles/tempo traveller.jpg',
      '/assets/vehicles/traveller.png'
    ]
  },
  {
    name: 'Fortuner',
    icon: '🚙',
    seating: '7',
    perKm: '₹-',
    extraHr: '₹150',
    nightHalt: '₹500',
    images: [
      '/assets/vehicles/fortuner.png',
      '/assets/vehicles/fortuner2.jpeg',
      '/assets/vehicles/fortuner3.jpg'
    ]
  },
  {
    name: 'Urbania',
    icon: '🚌',
    seating: '17 + 1',
    perKm: '₹-',
    extraHr: '₹150',
    nightHalt: '₹500',
    images: [
      '/assets/vehicles/urbania1.jpg',
      '/assets/vehicles/urbania2.jpg',
      '/assets/vehicles/urbania3.jpg',
      '/assets/vehicles/urbania4.jpg',
      '/assets/vehicles/urbania5.jpg',
      '/assets/vehicles/urbania6.png'
    ]
  },
  {
    name: 'Mini Bus',
    icon: '🚌',
    seating: '32',
    perKm: '₹-',
    extraHr: '₹150',
    nightHalt: '₹500',
    images: [
      '/assets/vehicles/luxurrybus.jpg'
    ]
  },
  {
    name: 'Luxury Bus',
    icon: '🚌',
    seating: '35',
    perKm: '₹-',
    extraHr: '₹150',
    nightHalt: '₹500',
    images: [
      '/assets/vehicles/luxurrybus.jpg'
    ]
  }
];

function FleetPage() {
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openVehicleModal = (vehicle) => {
    setSelectedVehicle(vehicle);
    setCurrentImageIndex(0);
  };

  const closeVehicleModal = () => {
    setSelectedVehicle(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedVehicle) {
      setCurrentImageIndex((prev) => 
        prev === selectedVehicle.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedVehicle) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedVehicle.images.length - 1 : prev - 1
      );
    }
  };

  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto">
      <h1 className="text-4xl font-orbitron mb-6 text-orange-600">Our Fleet</h1>
      
      {/* Grid layout for vehicle cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {fleetData.map((vehicle, index) => (
          <div 
            key={index} 
            className="border border-orange-400 rounded-lg p-4 flex flex-col items-center bg-gray-900 hover:border-orange-500 transition-colors cursor-pointer"
            onClick={() => openVehicleModal(vehicle)}
          >
            <img 
              src={vehicle.images[0]} 
              alt={vehicle.name} 
              className="w-full h-32 object-cover rounded mb-4"
              onError={(e) => {
                e.target.src = '/assets/vehicles/default-car.png';
              }}
            />
            <div className="text-sm w-full">
              <p className="font-bold text-orange-400">{vehicle.icon} {vehicle.name}</p>
              <p>Seater: {vehicle.seating}</p>
              <p>Per Km: {vehicle.perKm}</p>
              <p>Extra Hr: {vehicle.extraHr}</p>
              <p>Night Halt: {vehicle.nightHalt}</p>
            </div>
            <button className="mt-4 bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 w-full">
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* Vehicle Detail Modal */}
      {selectedVehicle && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-orange-400">
                  {selectedVehicle.icon} {selectedVehicle.name}
                </h2>
                <button 
                  onClick={closeVehicleModal}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Image Gallery */}
              <div className="relative mb-6">
                <div className="relative h-96 overflow-hidden rounded-lg">
                  <img 
                    src={selectedVehicle.images[currentImageIndex]} 
                    alt={`${selectedVehicle.name} - ${currentImageIndex + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = '/assets/vehicles/default-car.png';
                    }}
                  />
                  
                  {/* Navigation arrows */}
                  {selectedVehicle.images.length > 1 && (
                    <>
                      <button 
                        onClick={prevImage}
                        className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
                      >
                        ←
                      </button>
                      <button 
                        onClick={nextImage}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
                      >
                        →
                      </button>
                    </>
                  )}
                </div>

                {/* Image indicators */}
                {selectedVehicle.images.length > 1 && (
                  <div className="flex justify-center mt-4 space-x-2">
                    {selectedVehicle.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full ${
                          index === currentImageIndex ? 'bg-orange-500' : 'bg-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Vehicle Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-orange-300 mb-3">Vehicle Specifications</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="text-orange-400">Seating Capacity:</span> {selectedVehicle.seating}</p>
                    <p><span className="text-orange-400">Rate per Km:</span> {selectedVehicle.perKm}</p>
                    <p><span className="text-orange-400">Extra Hour:</span> {selectedVehicle.extraHr}</p>
                    <p><span className="text-orange-400">Night Halt:</span> {selectedVehicle.nightHalt}</p>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-orange-300 mb-3">Book Now</h3>
                  <button className="w-full bg-orange-500 text-white py-3 px-6 rounded hover:bg-orange-600 transition-colors">
                    Book {selectedVehicle.name}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default FleetPage;

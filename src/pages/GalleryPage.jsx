import React from 'react'

function GalleryPage() {
  // Online image URLs for different categories
  const galleryImages = [
    {
      id: 1,
      category: "Our Fleet",
      title: "Luxury Sedan",
      imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Premium comfort for your journey"
    },
    {
      id: 2,
      category: "Our Fleet",
      title: "SUV Collection",
      imageUrl: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Spacious and comfortable rides"
    },
    {
      id: 3,
      category: "Our Fleet",
      title: "Luxury Van",
      imageUrl: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Perfect for group travel"
    },
    {
      id: 4,
      category: "Happy Customers",
      title: "Family Trip",
      imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Creating memories together"
    },
    {
      id: 5,
      category: "Happy Customers",
      title: "Business Travel",
      imageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Professional service for business needs"
    },
    {
      id: 6,
      category: "Destinations",
      title: "Mountain Views",
      imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Scenic routes through mountains"
    },
    {
      id: 7,
      category: "Destinations",
      title: "Coastal Drive",
      imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Beautiful coastal journeys"
    },
    {
      id: 8,
      category: "Destinations",
      title: "City Tours",
      imageUrl: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Explore vibrant cities"
    },
    {
      id: 9,
      category: "Our Fleet",
      title: "Premium Interior",
      imageUrl: "https://images.unsplash.com/photo-1563720223420-5b42bdba52b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Comfort and luxury combined"
    }
  ]

  return (
    <main className="min-h-screen p-8 max-w-7xl mx-auto">
      <h1 className="text-4xl font-orbitron mb-8 text-orange-600 text-center">Our Gallery</h1>
      
      <div className="mb-8">
        <p className="text-center text-gray-300 max-w-2xl mx-auto">
          Explore our collection of premium vehicles, happy customers, and beautiful destinations 
          we serve across Maharashtra and beyond.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {galleryImages.map((item) => (
          <div 
            key={item.id} 
            className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105"
          >
            <div className="relative">
              <img 
                src={item.imageUrl} 
                alt={item.title}
                className="w-full h-64 object-cover"
                loading="lazy"
              />
              <div className="absolute top-2 right-2 bg-orange-600 text-white px-2 py-1 rounded text-xs">
                {item.category}
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-orange-400 mb-1">{item.title}</h3>
              <p className="text-gray-300 text-sm">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-gray-400">
          All images are from our actual fleet and customer experiences. 
          Book your ride today and create your own memorable journey!
        </p>
      </div>
    </main>
  )
}

export default GalleryPage

const packages = [
  {
    id: 1,
    name: "Badrinath Temple",
    location: "Uttarakhand",
    category: "Char Dham",
    image: "/assets/temples/badrinath.jpg",
    description: "One of the Char Dhams, this ancient temple is dedicated to Lord Vishnu. It is located between the Nar and Narayan mountain ranges.",
    bestTime: "May to June and September to October",
    closedMonths: "November to April",
    services: [
      "Outstation trips from Dehradun or Haridwar",
      "Cab from Joshimath to Badrinath",
      "Multi-day pilgrimage packages"
    ],
    charges: {
      type: "Package Deal",
      amount: "₹15,000-25,000",
      duration: "4-5 day round trip",
      includes: "Waiting charges and driver allowance"
    },
    daysPackage: {
      duration: "4-5 days",
      description: "Badrinath-Kedarnath package covering travel, accommodation, and sightseeing"
    },
    highlights: ["Char Dham pilgrimage", "Mountain ranges", "Ancient temple"]
  },
  {
    id: 2,
    name: "Golden Temple",
    location: "Amritsar, Punjab",
    category: "Sikh Gurdwara",
    image: "/assets/temples/golden-temple.jpg",
    description: "The holiest Gurdwara of Sikhism, famous for its stunning architecture and sarovar (holy tank). It is a symbol of brotherhood and equality.",
    bestTime: "October to March",
    services: [
      "Local sightseeing tours",
      "Airport transfers",
      "Outstation trips to Wagah Border and Jallianwala Bagh"
    ],
    charges: {
      type: "Local Tour",
      amount: "₹1,000-2,000",
      duration: "Few hours"
    },
    daysPackage: {
      duration: "2 days",
      description: "Golden Temple, Wagah Border ceremony, Jallianwala Bagh, and local market visits"
    },
    highlights: ["Holiest Sikh shrine", "Stunning architecture", "Sarovar holy tank"]
  },
  {
    id: 3,
    name: "Vaishno Devi Temple",
    location: "Katra, Jammu & Kashmir",
    category: "Hindu Pilgrimage",
    image: "/assets/temples/vaishno-devi.jpg",
    description: "A sacred Hindu pilgrimage site dedicated to Goddess Vaishno Devi. Pilgrims trek 12 km uphill to reach the shrine.",
    bestTime: "March to October",
    note: "Temple open all year, winters extremely cold",
    services: [
      "Transfers from Jammu airport/railway station to Katra",
      "Pilgrimage support services"
    ],
    charges: {
      type: "One-way Transfer",
      amount: "₹2,000-3,000",
      route: "Jammu to Katra"
    },
    daysPackage: {
      duration: "3 days",
      description: "Transfers, accommodation in Katra, and a day for the trek"
    },
    highlights: ["12 km uphill trek", "Sacred cave shrine", "Mountain pilgrimage"]
  },
  {
    id: 4,
    name: "Jagannath Temple",
    location: "Puri, Odisha",
    category: "Hindu Temple",
    image: "/assets/temples/jagannath.jpg",
    description: "An important pilgrimage site for Hindus, dedicated to Lord Jagannath, a form of Lord Vishnu. The annual Ratha Yatra festival is world-famous.",
    bestTime: "October to February",
    services: [
      "Local sightseeing in Puri",
      "Transfers from Bhubaneswar airport/railway station",
      "Trips to Konark Sun Temple and Chilika Lake"
    ],
    charges: {
      type: "Local Trip",
      amount: "₹1,500-2,500",
      duration: "Half day",
      includes: "Temple and beaches"
    },
    daysPackage: {
      duration: "3 days",
      description: "Puri-Konark-Bhubaneswar tour covering three important sites"
    },
    highlights: ["Ratha Yatra festival", "Lord Jagannath", "Konark Sun Temple"]
  },
  {
    id: 5,
    name: "Meenakshi Temple",
    location: "Madurai, Tamil Nadu",
    category: "Historic Temple",
    image: "/assets/temples/meenakshi.jpg",
    description: "A historic Hindu temple on the southern bank of the Vaigai River, dedicated to Goddess Meenakshi and Lord Sundareswarar. Known for its stunning gopurams (towers) and intricate carvings.",
    bestTime: "October to March",
    services: [
      "Local tours of Madurai city",
      "Temple visits",
      "Thirumalai Nayakkar Palace and Gandhi Museum tours"
    ],
    charges: {
      type: "Half-day Tour",
      amount: "₹1,000-1,500",
      duration: "4-5 hours"
    },
    daysPackage: {
      duration: "3 days",
      description: "Madurai and Rameswaram package for pilgrims"
    },
    highlights: ["Stunning gopurams", "Intricate carvings", "Historic architecture"]
  },
  {
    id: 6,
    name: "Kailasa Temple",
    location: "Ellora Caves, Maharashtra",
    category: "Rock-cut Temple",
    image: "/assets/temples/kailasa.jpg",
    description: "A massive rock-cut Hindu temple and one of the largest ancient rock-cut temples in the world. It was carved out of a single rock.",
    bestTime: "October to March",
    services: [
      "Cab services from Aurangabad to Ellora Caves",
      "Guided tours available"
    ],
    charges: {
      type: "Day Trip",
      amount: "₹2,500-4,000",
      duration: "Full day",
      includes: "Ellora and Ajanta Caves"
    },
    daysPackage: {
      duration: "2 days",
      description: "Ajanta and Ellora caves tour from Aurangabad"
    },
    highlights: ["Single rock carving", "Largest ancient rock-cut temple", "UNESCO World Heritage"]
  }
];

export default packages;

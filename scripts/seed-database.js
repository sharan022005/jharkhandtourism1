const { MongoClient } = require("mongodb")

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017"
const DB_NAME = "jharkhand_tourism"

const sampleDestinations = [
  {
    name: "Netarhat",
    description:
      "Known as the 'Queen of Chotanagpur', Netarhat is a hill station famous for its sunrise and sunset views.",
    location: {
      latitude: 23.4667,
      longitude: 84.2667,
      address: "Netarhat, Latehar District",
      district: "Latehar",
      state: "Jharkhand",
    },
    category: "Hill Station",
    images: ["/placeholder-4qpag.png", "/placeholder-j2ndo.png"],
    amenities: ["Parking", "Restaurant", "Accommodation", "Viewpoint"],
    entryFee: 20,
    timings: {
      open: "06:00",
      close: "18:00",
    },
    bestTimeToVisit: ["October", "November", "December", "January", "February"],
    rating: 4.5,
    reviews: [],
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Betla National Park",
    description:
      "One of the first national parks in India, known for its wildlife including tigers, elephants, and various bird species.",
    location: {
      latitude: 23.8833,
      longitude: 84.1833,
      address: "Betla, Latehar District",
      district: "Latehar",
      state: "Jharkhand",
    },
    category: "National Park",
    images: ["/placeholder-3zz5k.png", "/placeholder-c3i6h.png"],
    amenities: ["Safari", "Guide Service", "Rest House", "Canteen"],
    entryFee: 100,
    timings: {
      open: "06:00",
      close: "17:00",
    },
    bestTimeToVisit: ["November", "December", "January", "February", "March"],
    rating: 4.3,
    reviews: [],
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Hundru Falls",
    description: "A spectacular waterfall formed by the Subarnarekha River, dropping from a height of 98 meters.",
    location: {
      latitude: 23.4167,
      longitude: 85.5833,
      address: "Hundru, Ranchi District",
      district: "Ranchi",
      state: "Jharkhand",
    },
    category: "Waterfall",
    images: ["/placeholder-3o5i2.png", "/placeholder-cwfpb.png"],
    amenities: ["Parking", "Food Stalls", "Photography Point"],
    entryFee: 10,
    timings: {
      open: "07:00",
      close: "18:00",
    },
    bestTimeToVisit: ["July", "August", "September", "October"],
    rating: 4.2,
    reviews: [],
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Dassam Falls",
    description: "A beautiful waterfall on the Kanchi River, known for its scenic beauty and peaceful environment.",
    location: {
      latitude: 23.3833,
      longitude: 85.4167,
      address: "Taimara, Ranchi District",
      district: "Ranchi",
      state: "Jharkhand",
    },
    category: "Waterfall",
    images: ["/placeholder-wcnfh.png", "/placeholder-7vf82.png"],
    amenities: ["Parking", "Picnic Area", "Food Stalls"],
    entryFee: 5,
    timings: {
      open: "06:00",
      close: "19:00",
    },
    bestTimeToVisit: ["July", "August", "September", "October", "November"],
    rating: 4.0,
    reviews: [],
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Jagannath Temple Ranchi",
    description:
      "A replica of the famous Jagannath Temple of Puri, this temple is a major pilgrimage site in Jharkhand.",
    location: {
      latitude: 23.3441,
      longitude: 85.3096,
      address: "Jagannath Temple Road, Ranchi",
      district: "Ranchi",
      state: "Jharkhand",
    },
    category: "Religious",
    images: ["/placeholder-5jloc.png", "/placeholder-8uzag.png"],
    amenities: ["Parking", "Prasad Counter", "Shoe Stand", "Wheelchair Access"],
    entryFee: 0,
    timings: {
      open: "05:00",
      close: "21:00",
    },
    bestTimeToVisit: ["All Year"],
    rating: 4.4,
    reviews: [],
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

const sampleProducts = [
  {
    sellerId: "507f1f77bcf86cd799439011",
    name: "Tribal Dokra Art Elephant",
    description: "Handcrafted brass elephant using traditional Dokra art technique by tribal artisans of Jharkhand.",
    category: "Handicrafts",
    price: 1500,
    images: ["/dokra-art-elephant-brass.jpg"],
    stock: 25,
    location: "Ranchi",
    tags: ["tribal art", "dokra", "brass", "elephant", "handicraft"],
    rating: 4.6,
    reviews: [],
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    sellerId: "507f1f77bcf86cd799439011",
    name: "Tussar Silk Saree",
    description: "Beautiful handwoven Tussar silk saree with traditional Jharkhand motifs and natural dyes.",
    category: "Textiles",
    price: 3500,
    images: ["/tussar-silk-saree-jharkhand.jpg"],
    stock: 15,
    location: "Chaibasa",
    tags: ["tussar silk", "saree", "handwoven", "traditional", "natural dyes"],
    rating: 4.8,
    reviews: [],
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    sellerId: "507f1f77bcf86cd799439011",
    name: "Bamboo Handicraft Set",
    description: "Eco-friendly bamboo handicraft set including baskets, decorative items, and utility products.",
    category: "Handicrafts",
    price: 800,
    images: ["/bamboo-handicraft-set.jpg"],
    stock: 40,
    location: "Gumla",
    tags: ["bamboo", "eco-friendly", "handicraft", "baskets", "utility"],
    rating: 4.3,
    reviews: [],
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    sellerId: "507f1f77bcf86cd799439011",
    name: "Tribal Jewelry Set",
    description: "Traditional tribal jewelry set with silver-plated ornaments and colorful beads.",
    category: "Jewelry",
    price: 2200,
    images: ["/tribal-jewelry-set-silver.jpg"],
    stock: 20,
    location: "Khunti",
    tags: ["tribal jewelry", "silver", "beads", "traditional", "ornaments"],
    rating: 4.5,
    reviews: [],
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

const sampleVehicles = [
  {
    providerId: "507f1f77bcf86cd799439013",
    type: "car",
    model: "Maruti Swift Dzire",
    capacity: 4,
    pricePerKm: 12,
    currentLocation: {
      latitude: 23.3441,
      longitude: 85.3096,
    },
    isAvailable: true,
    rating: 4.2,
    amenities: ["AC", "Music System", "GPS"],
    images: ["/maruti-swift-dzire-taxi.jpg"],
    licenseNumber: "JH01AB1234",
    driverName: "Ramesh Kumar",
    driverPhone: "+91-9876543210",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    providerId: "507f1f77bcf86cd799439013",
    type: "bus",
    model: "Tata Ultra Bus",
    capacity: 35,
    pricePerKm: 25,
    currentLocation: {
      latitude: 23.4667,
      longitude: 84.2667,
    },
    isAvailable: true,
    rating: 4.0,
    amenities: ["AC", "Comfortable Seats", "First Aid"],
    images: ["/placeholder.svg?height=200&width=300"],
    licenseNumber: "JH02CD5678",
    driverName: "Suresh Singh",
    driverPhone: "+91-9876543211",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    providerId: "507f1f77bcf86cd799439013",
    type: "taxi",
    model: "Mahindra Bolero",
    capacity: 7,
    pricePerKm: 15,
    currentLocation: {
      latitude: 23.8833,
      longitude: 84.1833,
    },
    isAvailable: true,
    rating: 4.1,
    amenities: ["AC", "Luggage Space", "Music System"],
    images: ["/placeholder.svg?height=200&width=300"],
    licenseNumber: "JH03EF9012",
    driverName: "Prakash Mahto",
    driverPhone: "+91-9876543212",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

async function seedDatabase() {
  const client = new MongoClient(MONGODB_URI)

  try {
    await client.connect()
    console.log("Connected to MongoDB")

    const db = client.db(DB_NAME)

    // Clear existing data
    await db.collection("destinations").deleteMany({})
    await db.collection("products").deleteMany({})
    await db.collection("vehicles").deleteMany({})

    console.log("Cleared existing data")

    // Insert sample data
    await db.collection("destinations").insertMany(sampleDestinations)
    console.log(`Inserted ${sampleDestinations.length} destinations`)

    await db.collection("products").insertMany(sampleProducts)
    console.log(`Inserted ${sampleProducts.length} products`)

    await db.collection("vehicles").insertMany(sampleVehicles)
    console.log(`Inserted ${sampleVehicles.length} vehicles`)

    console.log("Database seeding completed successfully!")
  } catch (error) {
    console.error("Error seeding database:", error)
  } finally {
    await client.close()
  }
}

// Run the seeding function
seedDatabase()

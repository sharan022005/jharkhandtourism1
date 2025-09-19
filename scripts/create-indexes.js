const { MongoClient } = require("mongodb")

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017"
const DB_NAME = "jharkhand_tourism"

async function createIndexes() {
  const client = new MongoClient(MONGODB_URI)

  try {
    await client.connect()
    console.log("Connected to MongoDB")

    const db = client.db(DB_NAME)

    // Destinations indexes
    await db.collection("destinations").createIndex({ "location.district": 1 })
    await db.collection("destinations").createIndex({ category: 1 })
    await db.collection("destinations").createIndex({ rating: -1 })
    await db.collection("destinations").createIndex({ isActive: 1 })
    await db.collection("destinations").createIndex({
      name: "text",
      description: "text",
      "location.address": "text",
    })
    console.log("Created destinations indexes")

    // Products indexes
    await db.collection("products").createIndex({ sellerId: 1 })
    await db.collection("products").createIndex({ category: 1 })
    await db.collection("products").createIndex({ price: 1 })
    await db.collection("products").createIndex({ rating: -1 })
    await db.collection("products").createIndex({ isActive: 1 })
    await db.collection("products").createIndex({
      name: "text",
      description: "text",
      tags: "text",
    })
    console.log("Created products indexes")

    // Bookings indexes
    await db.collection("bookings").createIndex({ userId: 1 })
    await db.collection("bookings").createIndex({ status: 1 })
    await db.collection("bookings").createIndex({ type: 1 })
    await db.collection("bookings").createIndex({ bookingDate: -1 })
    await db.collection("bookings").createIndex({ createdAt: -1 })
    console.log("Created bookings indexes")

    // Orders indexes
    await db.collection("orders").createIndex({ buyerId: 1 })
    await db.collection("orders").createIndex({ sellerId: 1 })
    await db.collection("orders").createIndex({ status: 1 })
    await db.collection("orders").createIndex({ createdAt: -1 })
    console.log("Created orders indexes")

    // Vehicles indexes
    await db.collection("vehicles").createIndex({ providerId: 1 })
    await db.collection("vehicles").createIndex({ type: 1 })
    await db.collection("vehicles").createIndex({ isAvailable: 1 })
    await db.collection("vehicles").createIndex({ rating: -1 })
    await db.collection("vehicles").createIndex({ currentLocation: "2dsphere" })
    console.log("Created vehicles indexes")

    // Users indexes
    await db.collection("users").createIndex({ email: 1 }, { unique: true })
    await db.collection("users").createIndex({ role: 1 })
    await db.collection("users").createIndex({ verified: 1 })
    console.log("Created users indexes")

    // Chat messages indexes
    await db.collection("chat_messages").createIndex({ sessionId: 1 })
    await db.collection("chat_messages").createIndex({ timestamp: -1 })
    await db.collection("chat_messages").createIndex({ userId: 1 })
    console.log("Created chat messages indexes")

    // Visitor stats indexes
    await db.collection("visitor_stats").createIndex({ date: -1 })
    await db.collection("visitor_stats").createIndex({ destinationId: 1 })
    await db.collection("visitor_stats").createIndex({ location: "2dsphere" })
    console.log("Created visitor stats indexes")

    console.log("All indexes created successfully!")
  } catch (error) {
    console.error("Error creating indexes:", error)
  } finally {
    await client.close()
  }
}

// Run the index creation function
createIndexes()

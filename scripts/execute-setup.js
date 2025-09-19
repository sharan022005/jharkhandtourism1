#!/usr/bin/env node

const { MongoClient } = require("mongodb")

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017"
const DB_NAME = "jharkhand_tourism"

async function executeSetup() {
  console.log("🚀 Starting Jharkhand Tourism Platform Setup...")

  const client = new MongoClient(MONGODB_URI)

  try {
    // Test connection
    await client.connect()
    console.log("✅ Connected to MongoDB successfully")

    const db = client.db(DB_NAME)

    // Check if collections exist
    const collections = await db.listCollections().toArray()
    const collectionNames = collections.map((c) => c.name)

    console.log("📊 Current collections:", collectionNames.length > 0 ? collectionNames : "None")

    // Create collections if they don't exist
    const requiredCollections = [
      "destinations",
      "products",
      "vehicles",
      "bookings",
      "orders",
      "users",
      "chat_messages",
      "visitor_stats",
    ]

    for (const collectionName of requiredCollections) {
      if (!collectionNames.includes(collectionName)) {
        await db.createCollection(collectionName)
        console.log(`✅ Created collection: ${collectionName}`)
      } else {
        console.log(`ℹ️  Collection already exists: ${collectionName}`)
      }
    }

    console.log("🎉 Database setup completed successfully!")
    console.log("📝 Next steps:")
    console.log('   1. Run "node scripts/create-indexes.js" to create database indexes')
    console.log('   2. Run "node scripts/seed-database.js" to populate with sample data')
    console.log("   3. Set up your environment variables (MONGODB_URI)")
  } catch (error) {
    console.error("❌ Error during setup:", error)
  } finally {
    await client.close()
  }
}

// Run if called directly
if (require.main === module) {
  executeSetup()
}

module.exports = { executeSetup }

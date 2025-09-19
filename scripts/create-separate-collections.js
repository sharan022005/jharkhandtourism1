import { MongoClient } from "mongodb"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/jharkhand_tourism"

async function createSeparateCollections() {
  const client = new MongoClient(MONGODB_URI)

  try {
    await client.connect()
    console.log("Connected to MongoDB")

    const db = client.db()

    // Create indexes for tourists collection
    await db.collection("tourists").createIndex({ email: 1 }, { unique: true })
    await db.collection("tourists").createIndex({ role: 1 })
    await db.collection("tourists").createIndex({ createdAt: 1 })

    // Create indexes for government_users collection
    await db.collection("government_users").createIndex({ email: 1 }, { unique: true })
    await db.collection("government_users").createIndex({ role: 1 })
    await db.collection("government_users").createIndex({ createdAt: 1 })

    console.log("Created indexes for separate collections")

    // Migrate existing users if they exist
    const existingUsers = await db.collection("users").find({}).toArray()

    if (existingUsers.length > 0) {
      console.log(`Found ${existingUsers.length} existing users to migrate`)

      const tourists = existingUsers.filter((user) => user.role !== "government")
      const governmentUsers = existingUsers.filter((user) => user.role === "government")

      if (tourists.length > 0) {
        await db.collection("tourists").insertMany(tourists)
        console.log(`Migrated ${tourists.length} tourists`)
      }

      if (governmentUsers.length > 0) {
        await db.collection("government_users").insertMany(governmentUsers)
        console.log(`Migrated ${governmentUsers.length} government users`)
      }

      console.log("Migration completed successfully")
      console.log('You can now safely remove the old "users" collection if desired')
    } else {
      console.log("No existing users found to migrate")
    }
  } catch (error) {
    console.error("Error creating separate collections:", error)
  } finally {
    await client.close()
  }
}

createSeparateCollections()

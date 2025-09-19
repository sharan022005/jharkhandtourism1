import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import bcrypt from "bcryptjs"

export async function POST(request: NextRequest) {
  try {
    const { firstName, lastName, email, phone, password, role = "tourist" } = await request.json()

    // Validate required fields
    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // Validate password strength
    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters long" }, { status: 400 })
    }

    const { db } = await connectToDatabase()

    const collectionName = role === "government" ? "government_users" : "tourists"

    const existingTourist = await db.collection("tourists").findOne({ email })
    const existingGovernment = await db.collection("government_users").findOne({ email })

    if (existingTourist || existingGovernment) {
      return NextResponse.json({ error: "User with this email already exists" }, { status: 409 })
    }

    // Hash password
    const saltRounds = 12
    const hashedPassword = await bcrypt.hash(password, saltRounds)

    // Create user object
    const newUser = {
      email,
      name: `${firstName} ${lastName}`,
      role,
      phone: phone || "",
      address: "",
      verified: false,
      password: hashedPassword,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection(collectionName).insertOne(newUser)

    // Remove password from response
    const { password: _, ...userResponse } = newUser

    return NextResponse.json(
      {
        message: "User registered successfully",
        user: { ...userResponse, _id: result.insertedId },
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { requireAuth } from "@/lib/auth-utils"
import { ObjectId } from "mongodb"

export async function PUT(request: NextRequest) {
  try {
    const payload = requireAuth(request)
    const { name, phone, address } = await request.json()

    // Validate required fields
    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 })
    }

    const { db } = await connectToDatabase()

    const collectionName = payload.role === "government" ? "government_users" : "tourists"

    // Update user profile
    const updateData: any = {
      name,
      updatedAt: new Date(),
    }

    if (phone !== undefined) updateData.phone = phone
    if (address !== undefined) updateData.address = address

    const result = await db
      .collection(collectionName)
      .findOneAndUpdate(
        { _id: new ObjectId(payload.userId) },
        { $set: updateData },
        { returnDocument: "after", projection: { password: 0 } },
      )

    if (!result) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json(
      {
        message: "Profile updated successfully",
        user: result,
      },
      { status: 200 },
    )
  } catch (error: any) {
    console.error("Profile update error:", error)

    if (error.message === "No authentication token found" || error.message === "Invalid or expired token") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

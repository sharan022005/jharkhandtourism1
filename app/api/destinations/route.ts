import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { Destination } from "@/lib/models"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const district = searchParams.get("district")
    const limit = Number.parseInt(searchParams.get("limit") || "10")
    const page = Number.parseInt(searchParams.get("page") || "1")

    const db = await getDatabase()
    const collection = db.collection<Destination>("destinations")

    const filter: any = { isActive: true }
    if (category) filter.category = category
    if (district) filter["location.district"] = district

    const destinations = await collection
      .find(filter)
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ rating: -1 })
      .toArray()

    const total = await collection.countDocuments(filter)

    return NextResponse.json({
      destinations,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("Error fetching destinations:", error)
    return NextResponse.json({ error: "Failed to fetch destinations" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const db = await getDatabase()
    const collection = db.collection<Destination>("destinations")

    const destination: Destination = {
      ...body,
      rating: 0,
      reviews: [],
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await collection.insertOne(destination)

    return NextResponse.json({
      success: true,
      destinationId: result.insertedId,
    })
  } catch (error) {
    console.error("Error creating destination:", error)
    return NextResponse.json({ error: "Failed to create destination" }, { status: 500 })
  }
}

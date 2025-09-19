import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { Vehicle } from "@/lib/models"
import { ObjectId } from "mongodb"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get("type")
    const location = searchParams.get("location")
    const available = searchParams.get("available")

    const db = await getDatabase()
    const collection = db.collection<Vehicle>("vehicles")

    const filter: any = {}
    if (type) filter.type = type
    if (available === "true") filter.isAvailable = true

    const vehicles = await collection.find(filter).sort({ rating: -1 }).toArray()

    return NextResponse.json(vehicles)
  } catch (error) {
    console.error("Error fetching vehicles:", error)
    return NextResponse.json({ error: "Failed to fetch vehicles" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const db = await getDatabase()
    const collection = db.collection<Vehicle>("vehicles")

    const vehicle: Vehicle = {
      ...body,
      providerId: new ObjectId(body.providerId),
      rating: 0,
      isAvailable: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await collection.insertOne(vehicle)

    return NextResponse.json({
      success: true,
      vehicleId: result.insertedId,
    })
  } catch (error) {
    console.error("Error creating vehicle:", error)
    return NextResponse.json({ error: "Failed to create vehicle" }, { status: 500 })
  }
}

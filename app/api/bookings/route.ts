import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { Booking } from "@/lib/models"
import { ObjectId } from "mongodb"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")
    const status = searchParams.get("status")
    const type = searchParams.get("type")

    const db = await getDatabase()
    const collection = db.collection<Booking>("bookings")

    const filter: any = {}
    if (userId) filter.userId = new ObjectId(userId)
    if (status) filter.status = status
    if (type) filter.type = type

    const bookings = await collection.find(filter).sort({ createdAt: -1 }).toArray()

    return NextResponse.json(bookings)
  } catch (error) {
    console.error("Error fetching bookings:", error)
    return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const db = await getDatabase()
    const collection = db.collection<Booking>("bookings")

    const booking: Booking = {
      ...body,
      userId: new ObjectId(body.userId),
      itemId: new ObjectId(body.itemId),
      status: "pending",
      paymentStatus: "pending",
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await collection.insertOne(booking)

    return NextResponse.json({
      success: true,
      bookingId: result.insertedId,
    })
  } catch (error) {
    console.error("Error creating booking:", error)
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 })
  }
}

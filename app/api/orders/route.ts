import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { Order } from "@/lib/models"
import { ObjectId } from "mongodb"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const buyerId = searchParams.get("buyerId")
    const sellerId = searchParams.get("sellerId")
    const status = searchParams.get("status")

    const db = await getDatabase()
    const collection = db.collection<Order>("orders")

    const filter: any = {}
    if (buyerId) filter.buyerId = new ObjectId(buyerId)
    if (sellerId) filter.sellerId = new ObjectId(sellerId)
    if (status) filter.status = status

    const orders = await collection.find(filter).sort({ createdAt: -1 }).toArray()

    return NextResponse.json(orders)
  } catch (error) {
    console.error("Error fetching orders:", error)
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const db = await getDatabase()
    const collection = db.collection<Order>("orders")

    const order: Order = {
      ...body,
      buyerId: new ObjectId(body.buyerId),
      sellerId: new ObjectId(body.sellerId),
      products: body.products.map((p: any) => ({
        ...p,
        productId: new ObjectId(p.productId),
      })),
      status: "pending",
      paymentStatus: "pending",
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await collection.insertOne(order)

    return NextResponse.json({
      success: true,
      orderId: result.insertedId,
    })
  } catch (error) {
    console.error("Error creating order:", error)
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}

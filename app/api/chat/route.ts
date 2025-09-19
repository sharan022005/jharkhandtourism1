import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { ChatMessage } from "@/lib/models"

export async function POST(request: NextRequest) {
  try {
    const { message, sessionId } = await request.json()

    // Simple AI response logic (you can integrate with actual AI service)
    let response = "I'm here to help you explore Jharkhand! "

    if (message.toLowerCase().includes("destination") || message.toLowerCase().includes("place")) {
      response +=
        "Jharkhand has amazing destinations like Netarhat, Betla National Park, and Hundru Falls. Would you like specific recommendations?"
    } else if (message.toLowerCase().includes("book") || message.toLowerCase().includes("booking")) {
      response +=
        "You can book destinations, transport, and local products through our platform. What would you like to book?"
    } else if (message.toLowerCase().includes("transport")) {
      response += "We offer various transport options including cars, buses, and taxis. Where would you like to go?"
    } else {
      response += "I can help you with destinations, bookings, transport, and local products. What are you looking for?"
    }

    const db = await getDatabase()
    const collection = db.collection<ChatMessage>("chat_messages")

    const chatMessage: ChatMessage = {
      message,
      response,
      timestamp: new Date(),
      sessionId,
    }

    await collection.insertOne(chatMessage)

    return NextResponse.json({ response })
  } catch (error) {
    console.error("Error processing chat:", error)
    return NextResponse.json({ error: "Failed to process message" }, { status: 500 })
  }
}

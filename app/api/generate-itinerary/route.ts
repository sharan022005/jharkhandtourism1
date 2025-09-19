import { type NextRequest, NextResponse } from "next/server"
import { generateItinerary } from "@/lib/gemini-client"

export async function POST(request: NextRequest) {
  try {
    const { title, duration, travelers, budget, interests } = await request.json()

    const itineraryData = await generateItinerary({
      title,
      duration,
      travelers,
      budget,
      interests,
    })

    return NextResponse.json({
      success: true,
      itinerary: itineraryData,
    })
  } catch (error) {
    console.error("Error generating itinerary:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate itinerary. Please try again.",
      },
      { status: 500 },
    )
  }
}

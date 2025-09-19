import { type NextRequest, NextResponse } from "next/server"
import { generateChatResponse } from "@/lib/gemini-client"

export async function POST(request: NextRequest) {
  try {
    const { message, language = "english" } = await request.json()

    const responseText = await generateChatResponse(message, language)

    return NextResponse.json({
      success: true,
      response: responseText,
    })
  } catch (error) {
    console.error("Error in AI chat:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to get AI response. Please try again.",
      },
      { status: 500 },
    )
  }
}

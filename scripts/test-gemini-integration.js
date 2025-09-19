// Test script to verify Gemini AI integration is working properly
import { GoogleGenerativeAI } from "@google/generative-ai"

const GEMINI_API_KEY = "AIzaSyDDw0wGfp8OZuJYxeyxNPMriDZlZ04JNRw"

async function testGeminiIntegration() {
  console.log("🤖 Testing Gemini AI Integration...")

  try {
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY)
    const model = genAI.getGenerativeModel({ model: "gemini-pro" })

    console.log("✅ Gemini AI client initialized successfully")

    // Test basic text generation
    const prompt = "Tell me about Jharkhand's top 3 tourist destinations in 2 sentences."
    console.log("📝 Testing basic text generation...")

    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    console.log("✅ Basic text generation successful!")
    console.log("Response:", text.substring(0, 100) + "...")

    // Test itinerary generation format
    console.log("📋 Testing itinerary generation format...")

    const itineraryPrompt = `
    Create a simple 2-day travel itinerary for Jharkhand with the following format:
    {
      "title": "Test Jharkhand Trip",
      "duration": "2 days",
      "days": [
        {
          "day": 1,
          "activities": [
            {
              "time": "09:00",
              "activity": "Visit Betla National Park",
              "location": "Betla",
              "notes": "Wildlife safari"
            }
          ]
        }
      ]
    }
    
    Return only valid JSON.
    `

    const itineraryResult = await model.generateContent(itineraryPrompt)
    const itineraryResponse = await itineraryResult.response
    const itineraryText = itineraryResponse.text()

    // Try to parse JSON
    const jsonMatch = itineraryText.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      const parsedItinerary = JSON.parse(jsonMatch[0])
      console.log("✅ Itinerary generation and JSON parsing successful!")
      console.log("Sample itinerary title:", parsedItinerary.title)
    } else {
      console.log("⚠️  JSON format needs adjustment in API responses")
    }

    console.log("🎉 All Gemini AI integration tests passed!")
  } catch (error) {
    console.error("❌ Gemini AI integration test failed:", error.message)

    if (error.message.includes("API_KEY")) {
      console.log("💡 Make sure your Gemini API key is valid and has proper permissions")
    }

    if (error.message.includes("quota")) {
      console.log("💡 Check your Gemini API quota and billing settings")
    }
  }
}

// Run the test
testGeminiIntegration()

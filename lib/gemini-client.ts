// Centralized Gemini AI client configuration
import { GoogleGenerativeAI } from "@google/generative-ai"

const GEMINI_API_KEY = "AIzaSyDDw0wGfp8OZuJYxeyxNPMriDZlZ04JNRw"

if (!GEMINI_API_KEY) {
  throw new Error("Gemini API key is required. Please check your configuration.")
}

export const genAI = new GoogleGenerativeAI(GEMINI_API_KEY)

// Default model configuration
export const getGeminiModel = (modelName = "gemini-pro") => {
  return genAI.getGenerativeModel({ model: modelName })
}

// Helper function for itinerary generation
export const generateItinerary = async (params: {
  title: string
  duration: string
  travelers: number
  budget: string
  interests: string[]
}) => {
  const model = getGeminiModel()

  const prompt = `
  Create a detailed travel itinerary for Jharkhand, India with the following requirements:

  Trip Details:
  - Title: ${params.title || "Jharkhand Adventure"}
  - Duration: ${params.duration || "3-5 days"}
  - Number of travelers: ${params.travelers || 1}
  - Budget: ${params.budget || "mid-range"}
  - Interests: ${params.interests?.join(", ") || "Wildlife, Culture, Nature"}

  Please create a day-by-day itinerary that includes:
  1. Specific times for each activity (in 24-hour format)
  2. Activity names and descriptions
  3. Exact locations in Jharkhand
  4. Brief notes or tips for each activity

  Focus on authentic Jharkhand experiences including:
  - Betla National Park for wildlife
  - Hundru Falls and other waterfalls
  - Tribal heritage and culture
  - Deoghar and other spiritual sites
  - Local cuisine recommendations
  - Transportation between locations

  Return the response in this exact JSON format:
  {
    "title": "Trip title",
    "duration": "duration",
    "travelers": number,
    "budget": "budget range",
    "interests": ["interest1", "interest2"],
    "days": [
      {
        "day": 1,
        "activities": [
          {
            "time": "09:00",
            "activity": "Activity name",
            "location": "Specific location in Jharkhand",
            "notes": "Helpful tips or information"
          }
        ]
      }
    ]
  }

  Make sure all locations are real places in Jharkhand and activities are feasible within the time constraints.
  `

  const result = await model.generateContent(prompt)
  const response = await result.response
  const text = response.text()

  // Extract JSON from the response
  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) {
    throw new Error("No valid JSON found in response")
  }

  return JSON.parse(jsonMatch[0])
}

// Helper function for chat responses
export const generateChatResponse = async (message: string, language = "english") => {
  const model = getGeminiModel()

  const systemPrompt = `
  You are a knowledgeable travel assistant specializing in Jharkhand, India tourism. 
  You help tourists plan their trips, provide information about destinations, culture, wildlife, and practical travel advice.

  Key areas of expertise:
  - Jharkhand tourist destinations (Betla National Park, Hundru Falls, Deoghar, etc.)
  - Tribal culture and heritage
  - Wildlife and nature experiences  
  - Local cuisine and traditions
  - Transportation and accommodation
  - Best times to visit
  - Safety and travel tips

  Language: Respond in ${language}
  
  Be helpful, informative, and enthusiastic about Jharkhand's unique attractions.
  If asked about itinerary planning, offer to help create detailed day-by-day plans.
  `

  const prompt = `${systemPrompt}\n\nUser question: ${message}`

  const result = await model.generateContent(prompt)
  const response = await result.response
  return response.text()
}

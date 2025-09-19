"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { X, Send, Bot, User, Sparkles, Globe, MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface Message {
  id: string
  type: "user" | "ai"
  content: string
  timestamp: Date
}

interface ChatbotProps {
  onClose: () => void
  onItineraryGenerated?: (itinerary: any) => void
}

export function Chatbot({ onClose, onItineraryGenerated }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "ai",
      content:
        "Namaste! 🙏 I'm your AI travel assistant for Jharkhand. I can help you create personalized itineraries, suggest destinations, and provide travel tips. What would you like to explore?",
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [sessionId] = useState(() => `session_${Date.now()}`)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputMessage,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: inputMessage,
          sessionId: sessionId,
        }),
      })

      const data = await response.json()

      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: data.response || "I'm sorry, I couldn't process your request right now.",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, aiResponse])
    } catch (error) {
      console.error("Error sending message:", error)
      const errorResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: "I'm sorry, there was an error processing your request. Please try again.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorResponse])
    } finally {
      setIsTyping(false)
    }
  }

  const generateSampleItinerary = () => {
    const sampleItinerary = {
      title: "AI-Generated Jharkhand Cultural & Nature Experience",
      duration: "5-7",
      travelers: 2,
      budget: "mid",
      interests: ["Wildlife", "Nature", "Culture", "Waterfalls", "Tribal Heritage"],
      days: [
        {
          day: 1,
          activities: [
            {
              time: "09:00",
              activity: "Arrival and Check-in",
              location: "Ranchi",
              notes: "Hotel near Birsa Munda Airport",
            },
            {
              time: "14:00",
              activity: "Tribal Heritage Museum Visit",
              location: "Ranchi",
              notes: "Cultural orientation with multilingual guide",
            },
            {
              time: "18:00",
              activity: "Local Tribal Marketplace",
              location: "Main Road, Ranchi",
              notes: "Authentic handicrafts shopping",
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              time: "06:00",
              activity: "Travel to Betla National Park",
              location: "Betla",
              notes: "3-hour drive with live tracking",
            },
            {
              time: "10:00",
              activity: "Wildlife Safari",
              location: "Betla National Park",
              notes: "Morning safari with verified guide",
            },
            {
              time: "16:00",
              activity: "Interactive Map Exploration",
              location: "Park premises",
              notes: "2D map-based nature walk",
            },
          ],
        },
        {
          day: 3,
          activities: [
            {
              time: "07:00",
              activity: "Travel to Hundru Falls",
              location: "Hundru Falls",
              notes: "2-hour drive from Betla",
            },
            {
              time: "10:00",
              activity: "Waterfall Photography",
              location: "Hundru Falls",
              notes: "98-meter waterfall experience",
            },
            { time: "15:00", activity: "Return to Ranchi", location: "Ranchi", notes: "Evening at leisure" },
          ],
        },
      ],
    }

    if (onItineraryGenerated) {
      onItineraryGenerated(sampleItinerary)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl h-[600px] flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary rounded-full">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <CardTitle className="flex items-center gap-2">
              AI Travel Assistant
              <Badge className="text-xs bg-primary/10 text-primary">Powered by AI</Badge>
            </CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col p-0">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.type === "ai" && (
                    <div className="p-2 bg-primary rounded-full h-8 w-8 flex items-center justify-center">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] p-3 rounded-lg whitespace-pre-line ${
                      message.type === "user" ? "bg-primary text-white" : "bg-gray-100 text-gray-900"
                    }`}
                  >
                    {message.content}
                  </div>
                  {message.type === "user" && (
                    <div className="p-2 bg-gray-500 rounded-full h-8 w-8 flex items-center justify-center">
                      <User className="h-4 w-4 text-white" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div className="p-2 bg-primary rounded-full h-8 w-8 flex items-center justify-center">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-gray-100 p-3 rounded-lg">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          <div className="p-4 border-t">
            <div className="flex gap-2 mb-3">
              <Button variant="outline" size="sm" onClick={generateSampleItinerary} className="text-xs bg-transparent">
                <Sparkles className="h-3 w-3 mr-1" />
                Generate AI Itinerary
              </Button>
              <Button variant="outline" size="sm" className="text-xs bg-transparent">
                <MapPin className="h-3 w-3 mr-1" />
                Show on Map
              </Button>
              <Button variant="outline" size="sm" className="text-xs bg-transparent">
                <Globe className="h-3 w-3 mr-1" />
                Translate
              </Button>
            </div>
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask about destinations, activities, or travel tips..."
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="flex-1"
              />
              <Button onClick={handleSendMessage} disabled={!inputMessage.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { X, Send, Bot, User, Sparkles, Globe, MapPin, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"

interface Message {
  id: string
  type: "user" | "ai"
  content: string
  timestamp: Date
}

interface AIChatbotProps {
  onClose: () => void
  onItineraryGenerated: (itinerary: any) => void
}

export function AIChatbot({ onClose, onItineraryGenerated }: AIChatbotProps) {
  const { toast } = useToast()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "ai",
      content:
        "Namaste! 🙏 I'm your Gemini AI travel assistant for Jharkhand. I can help you create personalized itineraries, suggest destinations, and provide travel tips in multiple languages. What would you like to explore?",
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState("english")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const languages = [
    { code: "english", name: "English", flag: "🇺🇸" },
    { code: "hindi", name: "हिंदी", flag: "🇮🇳" },
    { code: "santali", name: "Santali/Ho", flag: "🏛️" },
  ]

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
    const currentMessage = inputMessage
    setInputMessage("")
    setIsTyping(true)

    try {
      const response = await fetch("/api/chat-with-ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: currentMessage,
          language: selectedLanguage,
        }),
      })

      const data = await response.json()

      if (data.success) {
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          type: "ai",
          content: data.response,
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, aiResponse])
      } else {
        throw new Error(data.error)
      }
    } catch (error) {
      console.error("Error getting AI response:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])

      toast({
        title: "Connection Error",
        description: "Failed to get AI response. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsTyping(false)
    }
  }

  const generateSampleItinerary = async () => {
    setIsTyping(true)

    try {
      const response = await fetch("/api/generate-itinerary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: "AI-Generated Jharkhand Experience",
          duration: "5-7",
          travelers: 2,
          budget: "mid",
          interests: ["Wildlife", "Nature", "Culture", "Waterfalls", "Tribal Heritage"],
        }),
      })

      const data = await response.json()

      if (data.success) {
        onItineraryGenerated(data.itinerary)

        const aiResponse: Message = {
          id: Date.now().toString(),
          type: "ai",
          content:
            "Perfect! I've generated a comprehensive itinerary for you based on Jharkhand's best attractions. The itinerary has been loaded into your planner - you can now customize it further or save it directly!",
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, aiResponse])
      } else {
        throw new Error(data.error)
      }
    } catch (error) {
      console.error("Error generating itinerary:", error)
      const errorMessage: Message = {
        id: Date.now().toString(),
        type: "ai",
        content:
          "I'm sorry, I couldn't generate the itinerary right now. Please try again or ask me specific questions about Jharkhand destinations.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])

      toast({
        title: "Generation Failed",
        description: "Failed to generate itinerary. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsTyping(false)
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
              <Badge className="text-xs bg-primary/10 text-primary">Gemini AI</Badge>
            </CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {languages.map((lang) => (
                <Button
                  key={lang.code}
                  variant={selectedLanguage === lang.code ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedLanguage(lang.code)}
                  className="text-xs"
                >
                  {lang.flag} {lang.name}
                </Button>
              ))}
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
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
              <Button
                variant="outline"
                size="sm"
                onClick={generateSampleItinerary}
                className="text-xs bg-transparent"
                disabled={isTyping}
              >
                {isTyping ? <Loader2 className="h-3 w-3 mr-1 animate-spin" /> : <Sparkles className="h-3 w-3 mr-1" />}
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
                placeholder={
                  selectedLanguage === "hindi"
                    ? "गंतव्य, गतिविधियों या यात्रा सुझावों के बारे में पूछें..."
                    : "Ask about destinations, activities, or travel tips..."
                }
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="flex-1"
                disabled={isTyping}
              />
              <Button onClick={handleSendMessage} disabled={!inputMessage.trim() || isTyping}>
                {isTyping ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  Plus,
  Trash2,
  Save,
  Share,
  ArrowLeft,
  Bot,
  Sparkles,
  Loader2,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { AIChatbot } from "@/components/ai-chatbot"
import { useToast } from "@/hooks/use-toast"

export default function ItineraryPlanner() {
  const router = useRouter()
  const { toast } = useToast()
  const [showChatbot, setShowChatbot] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [itinerary, setItinerary] = useState({
    title: "",
    duration: "",
    travelers: 1,
    budget: "",
    interests: [],
    days: [
      {
        day: 1,
        activities: [{ time: "09:00", activity: "", location: "", notes: "" }],
      },
    ],
  })

  const handleBack = () => {
    router.back()
  }

  const handleAIGenerate = async () => {
    if (!itinerary.title || !itinerary.duration) {
      toast({
        title: "Missing Information",
        description: "Please fill in trip title and duration before generating with AI.",
        variant: "destructive",
      })
      return
    }

    setIsGenerating(true)
    try {
      const response = await fetch("/api/generate-itinerary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: itinerary.title,
          duration: itinerary.duration,
          travelers: itinerary.travelers,
          budget: itinerary.budget,
          interests: itinerary.interests,
          currentItinerary: itinerary,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setItinerary(data.itinerary)
        toast({
          title: "Itinerary Generated!",
          description: "Your AI-powered itinerary has been created successfully.",
        })
      } else {
        throw new Error(data.error)
      }
    } catch (error) {
      console.error("Error generating itinerary:", error)
      toast({
        title: "Generation Failed",
        description: "Failed to generate itinerary. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const interests = [
    "Wildlife",
    "Culture",
    "Adventure",
    "Photography",
    "Spirituality",
    "Nature",
    "Tribal Heritage",
    "Waterfalls",
    "Temples",
    "Museums",
  ]

  const popularDestinations = [
    "Betla National Park",
    "Hundru Falls",
    "Deoghar Temple",
    "Tribal Heritage Museum",
    "Netarhat Hill Station",
    "Palamau Fort",
    "Jonha Falls",
    "Baidyanath Temple",
  ]

  const addDay = () => {
    setItinerary({
      ...itinerary,
      days: [
        ...itinerary.days,
        {
          day: itinerary.days.length + 1,
          activities: [{ time: "09:00", activity: "", location: "", notes: "" }],
        },
      ],
    })
  }

  const addActivity = (dayIndex: number) => {
    const updatedDays = [...itinerary.days]
    updatedDays[dayIndex].activities.push({
      time: "",
      activity: "",
      location: "",
      notes: "",
    })
    setItinerary({ ...itinerary, days: updatedDays })
  }

  const removeActivity = (dayIndex: number, activityIndex: number) => {
    const updatedDays = [...itinerary.days]
    updatedDays[dayIndex].activities.splice(activityIndex, 1)
    setItinerary({ ...itinerary, days: updatedDays })
  }

  const updateActivity = (dayIndex: number, activityIndex: number, field: string, value: string) => {
    const updatedDays = [...itinerary.days]
    updatedDays[dayIndex].activities[activityIndex][field] = value
    setItinerary({ ...itinerary, days: updatedDays })
  }

  const toggleInterest = (interest: string) => {
    const updatedInterests = itinerary.interests.includes(interest)
      ? itinerary.interests.filter((i) => i !== interest)
      : [...itinerary.interests, interest]
    setItinerary({ ...itinerary, interests: updatedInterests })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-6">
          <Button variant="outline" onClick={handleBack} className="flex items-center gap-2 bg-transparent">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI-Powered Itinerary Planner</h1>
          <p className="text-gray-600">Create your perfect Jharkhand travel plan with Gemini AI</p>
        </div>

        {/* AI Assistant Button */}
        <Card className="mb-6 bg-gradient-to-r from-orange-100 to-amber-100 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-500 rounded-full">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Gemini AI Travel Assistant</h3>
                  <p className="text-sm text-gray-600">
                    Get personalized recommendations and instant itinerary generation
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleAIGenerate}
                  className="bg-orange-500 hover:bg-orange-600"
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate with AI
                    </>
                  )}
                </Button>
                <Button onClick={() => setShowChatbot(true)} variant="outline" className="bg-transparent">
                  <Bot className="h-4 w-4 mr-2" />
                  Chat with AI
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Basic Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Trip Details</CardTitle>
            <CardDescription>Tell us about your planned trip</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Trip Title</Label>
                <Input
                  id="title"
                  placeholder="My Jharkhand Adventure"
                  value={itinerary.title}
                  onChange={(e) => setItinerary({ ...itinerary, title: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Select
                  value={itinerary.duration}
                  onValueChange={(value) => setItinerary({ ...itinerary, duration: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-2">1-2 days</SelectItem>
                    <SelectItem value="3-5">3-5 days</SelectItem>
                    <SelectItem value="6-7">6-7 days</SelectItem>
                    <SelectItem value="8+">8+ days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="travelers">Number of Travelers</Label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="travelers"
                    type="number"
                    min="1"
                    className="pl-10"
                    value={itinerary.travelers}
                    onChange={(e) => setItinerary({ ...itinerary, travelers: Number.parseInt(e.target.value) })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="budget">Budget Range</Label>
                <Select
                  value={itinerary.budget}
                  onValueChange={(value) => setItinerary({ ...itinerary, budget: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select budget" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="budget">Budget (₹5,000-15,000)</SelectItem>
                    <SelectItem value="mid">Mid-range (₹15,000-30,000)</SelectItem>
                    <SelectItem value="luxury">Luxury (₹30,000+)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Interests</Label>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <Badge
                    key={interest}
                    variant={itinerary.interests.includes(interest) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleInterest(interest)}
                  >
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Daily Itinerary */}
        <div className="space-y-6">
          {itinerary.days.map((day, dayIndex) => (
            <Card key={dayIndex}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Day {day.day}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {day.activities.map((activity, activityIndex) => (
                  <div key={activityIndex} className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 border rounded-lg">
                    <div className="md:col-span-2">
                      <Label htmlFor={`time-${dayIndex}-${activityIndex}`}>Time</Label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          id={`time-${dayIndex}-${activityIndex}`}
                          type="time"
                          className="pl-10"
                          value={activity.time}
                          onChange={(e) => updateActivity(dayIndex, activityIndex, "time", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="md:col-span-4">
                      <Label htmlFor={`activity-${dayIndex}-${activityIndex}`}>Activity</Label>
                      <Input
                        id={`activity-${dayIndex}-${activityIndex}`}
                        placeholder="What will you do?"
                        value={activity.activity}
                        onChange={(e) => updateActivity(dayIndex, activityIndex, "activity", e.target.value)}
                      />
                    </div>

                    <div className="md:col-span-3">
                      <Label htmlFor={`location-${dayIndex}-${activityIndex}`}>Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          id={`location-${dayIndex}-${activityIndex}`}
                          placeholder="Where?"
                          className="pl-10"
                          value={activity.location}
                          onChange={(e) => updateActivity(dayIndex, activityIndex, "location", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <Label htmlFor={`notes-${dayIndex}-${activityIndex}`}>Notes</Label>
                      <Input
                        id={`notes-${dayIndex}-${activityIndex}`}
                        placeholder="Notes"
                        value={activity.notes}
                        onChange={(e) => updateActivity(dayIndex, activityIndex, "notes", e.target.value)}
                      />
                    </div>

                    <div className="md:col-span-1 flex items-end">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeActivity(dayIndex, activityIndex)}
                        disabled={day.activities.length === 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}

                <Button variant="outline" onClick={() => addActivity(dayIndex)} className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Activity
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Button onClick={addDay} variant="outline" className="flex-1 bg-transparent">
            <Plus className="h-4 w-4 mr-2" />
            Add Day
          </Button>
          <Button className="flex-1">
            <Save className="h-4 w-4 mr-2" />
            Save Itinerary
          </Button>
          <Button variant="outline" className="flex-1 bg-transparent">
            <Share className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>

        {/* Suggestions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Popular Destinations</CardTitle>
            <CardDescription>Consider adding these to your itinerary</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {popularDestinations.map((destination) => (
                <Badge key={destination} variant="outline" className="cursor-pointer hover:bg-orange-50">
                  {destination}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Chatbot */}
        {showChatbot && (
          <AIChatbot
            onClose={() => setShowChatbot(false)}
            onItineraryGenerated={(generatedItinerary) => {
              setItinerary(generatedItinerary)
              setShowChatbot(false)
            }}
          />
        )}
      </div>
    </div>
  )
}

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  MapPinIcon,
  CalendarIcon,
  ShareIcon,
  HeartIcon,
  CameraIcon,
  UsersIcon,
  MapIcon,
} from "@heroicons/react/24/outline"
import { StarIcon as StarSolidIcon } from "@heroicons/react/24/solid"
import Link from "next/link"

// Mock data - in real app this would come from API/database
const destinationData = {
  "betla-national-park": {
    id: "betla-national-park",
    name: "Betla National Park",
    location: "Latehar District, Jharkhand",
    description:
      "Betla National Park is one of the earliest tiger reserves of India, established in 1986. Spread over 979 square kilometers, it is home to tigers, elephants, sloth bears, and over 180 species of birds. The park offers an incredible wildlife experience with its dense forests and diverse ecosystem.",
    image: "/betla-national-park-wildlife-sanctuary-with-tigers.jpg",
    rating: 4.8,
    reviews: 324,
    category: "Wildlife",
    price: "From ₹2,500",
    duration: "2-3 days",
    highlights: ["Tiger Safari", "Elephant Spotting", "Bird Watching", "Forest Trails", "Photography"],
    bestTime: "October to April",
    timings: "6:00 AM - 6:00 PM",
    entryFee: "₹200 for Indians, ₹1000 for Foreigners",
    facilities: ["Safari Vehicles", "Rest Houses", "Canteen", "Guide Services"],
    gallery: [
      "/betla-national-park-wildlife-sanctuary-with-tigers.jpg",
      "/tiger-in-forest.jpg",
      "/elephant-herd.jpg",
      "/lush-forest.png",
    ],
  },
}

interface PageProps {
  params: {
    id: string
  }
}

export default function DestinationDetailPage({ params }: PageProps) {
  const destination = destinationData[params.id as keyof typeof destinationData]

  if (!destination) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Destination Not Found</h1>
          <p className="text-muted-foreground">The destination you're looking for doesn't exist.</p>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative">
        <div className="h-96 relative overflow-hidden">
          <img
            src={destination.image || "/placeholder.svg"}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute bottom-6 left-6 text-white">
            <Badge className="mb-2 bg-white/20 backdrop-blur-sm text-white border-white/30">
              {destination.category}
            </Badge>
            <h1 className="text-4xl font-bold mb-2">{destination.name}</h1>
            <div className="flex items-center gap-2">
              <MapPinIcon className="h-5 w-5" />
              <span className="text-lg">{destination.location}</span>
            </div>
          </div>
          <div className="absolute top-6 right-6 flex gap-2">
            <Button
              size="sm"
              variant="secondary"
              className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
            >
              <ShareIcon className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
            >
              <HeartIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Overview */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <StarSolidIcon
                            key={i}
                            className={`h-5 w-5 ${
                              i < Math.floor(destination.rating) ? "text-yellow-500" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-semibold">{destination.rating}</span>
                      <span className="text-muted-foreground">({destination.reviews} reviews)</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{destination.price}</div>
                    <div className="text-sm text-muted-foreground">per person</div>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">{destination.description}</p>
              </div>

              <Separator />

              {/* Interactive Map Section */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Explore on Interactive Map</h2>
                <Card className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="h-64 bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center border-2 border-dashed border-muted-foreground/20">
                      <div className="text-center">
                        <MapIcon className="h-12 w-12 text-primary mx-auto mb-4" />
                        <p className="text-muted-foreground font-medium">2D Interactive Map View</p>
                        <p className="text-sm text-muted-foreground mt-2">
                          Mapbox GL JS - Explore trails, facilities, and points of interest
                        </p>
                        <Button className="mt-4 bg-transparent" variant="outline">
                          <MapIcon className="h-4 w-4 mr-2" />
                          Launch Interactive Map
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Separator />

              {/* Highlights */}
              <div>
                <h2 className="text-2xl font-bold mb-4">What You'll Experience</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {destination.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Gallery */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Photo Gallery</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {destination.gallery.map((image, index) => (
                    <div key={index} className="relative group cursor-pointer">
                      <img
                        src={image || "/placeholder.svg"}
                        alt={`${destination.name} ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors rounded-lg flex items-center justify-center">
                        <CameraIcon className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Booking Card */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Book Your Visit</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">Check-in</label>
                        <Button variant="outline" className="w-full justify-start mt-1 bg-transparent">
                          <CalendarIcon className="h-4 w-4 mr-2" />
                          Select Date
                        </Button>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Guests</label>
                        <Button variant="outline" className="w-full justify-start mt-1 bg-transparent">
                          <UsersIcon className="h-4 w-4 mr-2" />2 Adults
                        </Button>
                      </div>
                    </div>
                    <Button className="w-full" size="lg">
                      Book Now - {destination.price}
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">Free cancellation up to 24 hours before</p>
                  </div>
                </CardContent>
              </Card>

              {/* AI Itinerary Suggestion */}
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                    <span>🤖</span>
                    AI Travel Assistant
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Get personalized itinerary suggestions for {destination.name}
                  </p>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/itinerary">Plan with AI</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Quick Info */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-4">Quick Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-medium">{destination.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Best Time</span>
                      <span className="font-medium">{destination.bestTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Timings</span>
                      <span className="font-medium">{destination.timings}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Entry Fee</span>
                      <span className="font-medium">{destination.entryFee}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Facilities */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-4">Facilities Available</h3>
                  <div className="space-y-2">
                    {destination.facilities.map((facility) => (
                      <div key={facility} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full" />
                        <span className="text-sm">{facility}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

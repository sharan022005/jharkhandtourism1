import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { DestinationCard } from "@/components/destination-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { MapIcon, MagnifyingGlassIcon, FunnelIcon, ViewColumnsIcon, MapPinIcon } from "@heroicons/react/24/outline"
import { Badge } from "@/components/ui/badge"

const destinations = [
  {
    id: "betla-national-park",
    name: "Betla National Park",
    location: "Latehar District",
    description: "Wildlife sanctuary with tigers, elephants, and diverse flora",
    image: "/betla-national-park-wildlife-sanctuary-with-tigers.jpg",
    rating: 4.8,
    reviews: 324,
    category: "Wildlife",
    price: "From ₹2,500",
    duration: "2-3 days",
    highlights: ["Tiger Safari", "Elephant Spotting", "Bird Watching"],
  },
  {
    id: "hundru-falls",
    name: "Hundru Falls",
    location: "Ranchi",
    description: "Spectacular 98-meter waterfall near Ranchi",
    image: "/hundru-falls-spectacular-waterfall-ranchi.jpg",
    rating: 4.6,
    reviews: 256,
    category: "Nature",
    price: "From ₹800",
    duration: "1 day",
    highlights: ["Waterfall Trek", "Photography", "Picnic Spots"],
  },
  {
    id: "tribal-heritage-museum",
    name: "Tribal Heritage Museum",
    location: "Ranchi",
    description: "Rich cultural heritage and traditional art forms",
    image: "/tribal-heritage-museum-traditional-art-cultural-ar.jpg",
    rating: 4.7,
    reviews: 189,
    category: "Culture",
    price: "From ₹200",
    duration: "Half day",
    highlights: ["Traditional Art", "Cultural Shows", "Handicrafts"],
  },
  {
    id: "deoghar-temple",
    name: "Baba Baidyanath Temple",
    location: "Deoghar",
    description: "One of the twelve Jyotirlingas, sacred pilgrimage site",
    image: "/ancient-temple-with-devotees.jpg",
    rating: 4.9,
    reviews: 567,
    category: "Spiritual",
    price: "Free",
    duration: "1-2 days",
    highlights: ["Jyotirlinga", "Pilgrimage", "Spiritual Experience"],
  },
  {
    id: "netarhat",
    name: "Netarhat Hill Station",
    location: "Latehar District",
    description: "Queen of Chotanagpur, famous for sunrise and sunset views",
    image: "/hill-station-sunrise-view.jpg",
    rating: 4.5,
    reviews: 298,
    category: "Hill Station",
    price: "From ₹1,500",
    duration: "2-3 days",
    highlights: ["Sunrise Point", "Sunset Point", "Cool Climate"],
  },
  {
    id: "hazaribagh-national-park",
    name: "Hazaribagh National Park",
    location: "Hazaribagh",
    description: "Dense forests with diverse wildlife and scenic beauty",
    image: "/forest-national-park-wildlife.jpg",
    rating: 4.4,
    reviews: 178,
    category: "Wildlife",
    price: "From ₹1,200",
    duration: "1-2 days",
    highlights: ["Wildlife Safari", "Forest Trails", "Bird Watching"],
  },
]

const categories = ["All", "Wildlife", "Nature", "Culture", "Spiritual", "Hill Station"]

export default function DestinationsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Header Section */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12">
        <div className="container">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Explore Destinations</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover the natural beauty, wildlife, and cultural heritage of Jharkhand with interactive 2D maps and
              AI-powered planning
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search destinations..." className="pl-10" />
              </div>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <FunnelIcon className="h-4 w-4" />
                Filters
              </Button>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <MapIcon className="h-4 w-4" />
                Interactive Map
              </Button>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={category === "All" ? "default" : "secondary"}
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-12">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Popular Destinations</h2>
              <p className="text-muted-foreground">{destinations.length} destinations found</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <ViewColumnsIcon className="h-4 w-4 mr-2" />
                Grid View
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button size="lg" variant="outline">
              Load More Destinations
            </Button>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Interactive Destination Map</h2>
            <p className="text-muted-foreground">
              Explore destinations with our interactive 2D map powered by Mapbox. Click on pins to view details and plan
              your route across Jharkhand.
            </p>
          </div>

          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="h-96 bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center border-2 border-dashed border-muted-foreground/20">
                <div className="text-center">
                  <MapPinIcon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <p className="text-muted-foreground font-medium">2D Interactive Map with Destination Pins</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Mapbox GL JS integration - Click pins to explore destinations
                  </p>
                  <Button className="mt-4 bg-transparent" variant="outline">
                    <MapIcon className="h-4 w-4 mr-2" />
                    Launch Map View
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}

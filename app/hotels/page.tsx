"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { MapPin, Users, Star, Wifi, Car, Coffee, Utensils, Shield, Search, Filter } from "lucide-react"
import { DatePickerWithRange } from "@/components/ui/date-range-picker"
import type { DateRange } from "react-day-picker"

interface Hotel {
  id: string
  name: string
  type: "hotel" | "homestay" | "resort"
  location: string
  rating: number
  reviews: number
  price: number
  originalPrice?: number
  image: string
  amenities: string[]
  description: string
  verified: boolean
  distance: string
}

export default function HotelsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLocation, setSelectedLocation] = useState("")
  const [selectedType, setSelectedType] = useState("")
  const [priceRange, setPriceRange] = useState("")
  const [guests, setGuests] = useState(2)
  const [dateRange, setDateRange] = useState<DateRange | undefined>()

  const hotels: Hotel[] = [
    {
      id: "1",
      name: "Betla Forest Lodge",
      type: "resort",
      location: "Betla National Park",
      rating: 4.5,
      reviews: 128,
      price: 3500,
      originalPrice: 4200,
      image: "/forest-lodge-eco-resort-betla-national-park.jpg",
      amenities: ["Wifi", "Restaurant", "Safari Tours", "Nature Walks"],
      description: "Eco-friendly resort in the heart of Betla National Park with wildlife viewing opportunities.",
      verified: true,
      distance: "2.5 km from park entrance",
    },
    {
      id: "2",
      name: "Tribal Heritage Homestay",
      type: "homestay",
      location: "Khunti",
      rating: 4.8,
      reviews: 89,
      price: 1800,
      image: "/tribal-heritage-homestay-traditional-architecture.jpg",
      amenities: ["Traditional Meals", "Cultural Programs", "Local Guide", "Handicraft Workshop"],
      description: "Authentic tribal homestay experience with traditional architecture and cultural immersion.",
      verified: true,
      distance: "15 km from Ranchi",
    },
    {
      id: "3",
      name: "Netarhat Hill Resort",
      type: "hotel",
      location: "Netarhat",
      rating: 4.3,
      reviews: 156,
      price: 2800,
      originalPrice: 3200,
      image: "/netarhat-hill-resort-sunrise-view-mountains.jpg",
      amenities: ["Mountain View", "Restaurant", "Parking", "Room Service"],
      description: "Scenic hill resort offering breathtaking sunrise views and comfortable accommodation.",
      verified: true,
      distance: "1 km from sunset point",
    },
    {
      id: "4",
      name: "Hundru Falls Retreat",
      type: "resort",
      location: "Hundru Falls",
      rating: 4.2,
      reviews: 94,
      price: 2200,
      image: "/hundru-falls-retreat-waterfall-view-resort.jpg",
      amenities: ["Waterfall View", "Restaurant", "Adventure Sports", "Spa"],
      description: "Peaceful retreat near the famous Hundru Falls with adventure activities.",
      verified: false,
      distance: "500m from waterfall",
    },
    {
      id: "5",
      name: "Ranchi Heritage Hotel",
      type: "hotel",
      location: "Ranchi",
      rating: 4.0,
      reviews: 203,
      price: 2500,
      image: "/ranchi-heritage-hotel-city-center-modern.jpg",
      amenities: ["City Center", "Business Center", "Gym", "Restaurant"],
      description: "Modern hotel in the heart of Ranchi with easy access to attractions and business districts.",
      verified: true,
      distance: "City center",
    },
    {
      id: "6",
      name: "Palamau Tiger Camp",
      type: "resort",
      location: "Palamau",
      rating: 4.6,
      reviews: 67,
      price: 4200,
      image: "/palamau-tiger-camp-wildlife-safari-luxury.jpg",
      amenities: ["Safari Tours", "Wildlife Photography", "Luxury Tents", "Naturalist Guide"],
      description: "Luxury wildlife camp offering premium safari experiences in Palamau Tiger Reserve.",
      verified: true,
      distance: "Inside tiger reserve",
    },
  ]

  const locations = ["All Locations", "Ranchi", "Betla National Park", "Netarhat", "Khunti", "Palamau", "Hundru Falls"]
  const types = ["All Types", "hotel", "homestay", "resort"]
  const priceRanges = ["All Prices", "Under ₹2000", "₹2000-₹3000", "₹3000-₹5000", "Above ₹5000"]

  const filteredHotels = hotels.filter((hotel) => {
    const matchesSearch =
      hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hotel.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesLocation =
      !selectedLocation || selectedLocation === "All Locations" || hotel.location === selectedLocation
    const matchesType = !selectedType || selectedType === "All Types" || hotel.type === selectedType
    const matchesPrice =
      !priceRange ||
      priceRange === "All Prices" ||
      (priceRange === "Under ₹2000" && hotel.price < 2000) ||
      (priceRange === "₹2000-₹3000" && hotel.price >= 2000 && hotel.price <= 3000) ||
      (priceRange === "₹3000-₹5000" && hotel.price >= 3000 && hotel.price <= 5000) ||
      (priceRange === "Above ₹5000" && hotel.price > 5000)

    return matchesSearch && matchesLocation && matchesType && matchesPrice
  })

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case "wifi":
        return <Wifi className="h-4 w-4" />
      case "parking":
      case "car":
        return <Car className="h-4 w-4" />
      case "restaurant":
      case "traditional meals":
        return <Utensils className="h-4 w-4" />
      case "coffee":
        return <Coffee className="h-4 w-4" />
      default:
        return <Shield className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Hotels & Homestays</h1>
          <p className="text-gray-600">Find the perfect accommodation for your Jharkhand adventure</p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div className="space-y-2">
                <Label>Search</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Hotel name or location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Location</Label>
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {types.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type === "All Types" ? type : type.charAt(0).toUpperCase() + type.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Price Range</Label>
                <Select value={priceRange} onValueChange={setPriceRange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select price range" />
                  </SelectTrigger>
                  <SelectContent>
                    {priceRanges.map((range) => (
                      <SelectItem key={range} value={range}>
                        {range}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Check-in & Check-out</Label>
                <DatePickerWithRange date={dateRange} setDate={setDateRange} />
              </div>

              <div className="space-y-2">
                <Label>Guests</Label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    type="number"
                    min="1"
                    max="10"
                    value={guests}
                    onChange={(e) => setGuests(Number.parseInt(e.target.value))}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="flex items-end">
                <Button className="w-full">
                  <Search className="h-4 w-4 mr-2" />
                  Search Hotels
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-gray-600">{filteredHotels.length} properties found</p>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            More Filters
          </Button>
        </div>

        {/* Hotel Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredHotels.map((hotel) => (
            <Card key={hotel.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/3">
                  <img
                    src={hotel.image || "/placeholder.svg"}
                    alt={hotel.name}
                    className="w-full h-48 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-2/3 p-6">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-semibold text-gray-900">{hotel.name}</h3>
                        {hotel.verified && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            <Shield className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                      </div>
                      <Badge variant="outline" className="mb-2">
                        {hotel.type.charAt(0).toUpperCase() + hotel.type.slice(1)}
                      </Badge>
                    </div>
                    <div className="text-right">
                      {hotel.originalPrice && (
                        <p className="text-sm text-gray-500 line-through">₹{hotel.originalPrice}</p>
                      )}
                      <p className="text-xl font-bold text-orange-600">₹{hotel.price}</p>
                      <p className="text-xs text-gray-500">per night</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{hotel.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{hotel.rating}</span>
                      <span className="text-sm text-gray-500">({hotel.reviews} reviews)</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-3">{hotel.description}</p>
                  <p className="text-xs text-gray-500 mb-3">{hotel.distance}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {hotel.amenities.slice(0, 4).map((amenity) => (
                      <div
                        key={amenity}
                        className="flex items-center gap-1 text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded"
                      >
                        {getAmenityIcon(amenity)}
                        {amenity}
                      </div>
                    ))}
                    {hotel.amenities.length > 4 && (
                      <span className="text-xs text-gray-500">+{hotel.amenities.length - 4} more</span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1 bg-transparent">
                      View Details
                    </Button>
                    <Button className="flex-1">Book Now</Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredHotels.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <p className="text-gray-500 mb-4">No hotels found matching your criteria</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("")
                  setSelectedLocation("")
                  setSelectedType("")
                  setPriceRange("")
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Navigation, Layers, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import type { Destination } from "@/lib/models"

interface InteractiveMapProps {
  destinations?: Destination[]
  className?: string
  onDestinationSelect?: (destination: Destination) => void
}

export function InteractiveMap({ destinations = [], className = "", onDestinationSelect }: InteractiveMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [mapLoaded, setMapLoaded] = useState(false)

  useEffect(() => {
    const fetchDestinations = async () => {
      if (destinations.length === 0) {
        try {
          const response = await fetch("/api/destinations")
          const data = await response.json()
          console.log("[v0] Fetched destinations for map:", data.destinations?.length || 0)
        } catch (error) {
          console.error("[v0] Error fetching destinations:", error)
        }
      }
    }

    fetchDestinations()

    if (mapContainer.current && !mapLoaded) {
      console.log("[v0] Initializing Mapbox GL JS with destinations:", destinations.length)

      // Simulate map loading
      setTimeout(() => {
        setMapLoaded(true)
        console.log("[v0] Map loaded successfully")
      }, 1000)
    }
  }, [destinations, mapLoaded])

  const handleDestinationClick = (destination: Destination) => {
    setSelectedDestination(destination)
    if (onDestinationSelect) {
      onDestinationSelect(destination)
    }
  }

  const filteredDestinations = destinations.filter(
    (dest) =>
      dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dest.location.district.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className={`relative bg-muted rounded-lg overflow-hidden ${className}`}>
      {/* Map Controls */}
      <div className="absolute top-4 left-4 z-10 space-y-2">
        <div className="bg-white rounded-lg shadow-lg p-2">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search destinations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 w-64"
            />
          </div>
        </div>
      </div>

      <div className="absolute top-4 right-4 z-10 space-y-2">
        <div className="bg-white rounded-lg shadow-lg p-2 space-y-1">
          <Button variant="ghost" size="sm" className="w-full justify-start">
            <Layers className="h-4 w-4 mr-2" />
            Layers
          </Button>
          <Button variant="ghost" size="sm" className="w-full justify-start">
            <Navigation className="h-4 w-4 mr-2" />
            My Location
          </Button>
        </div>
      </div>

      {/* Map Container */}
      <div
        ref={mapContainer}
        className="w-full h-full min-h-[400px] bg-gradient-to-br from-green-100 to-blue-100 relative"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23e5e7eb' fillOpacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      >
        {!mapLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Loading Interactive Map</h3>
              <p className="text-sm text-muted-foreground">Initializing Mapbox GL JS with destination markers...</p>
            </div>
          </div>
        )}

        {mapLoaded &&
          filteredDestinations.map((destination, index) => (
            <div
              key={destination._id?.toString()}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{
                left: `${20 + ((index * 20) % 60)}%`,
                top: `${25 + ((index * 15) % 50)}%`,
              }}
              onClick={() => handleDestinationClick(destination)}
            >
              <div className="p-2 bg-red-500 rounded-full text-white shadow-lg hover:scale-110 transition-transform">
                <MapPin className="h-4 w-4" />
              </div>
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded text-xs font-medium shadow-md whitespace-nowrap">
                {destination.name}
              </div>
            </div>
          ))}

        {/* Mapbox Attribution */}
        <div className="absolute bottom-2 right-2 text-xs text-gray-500 bg-white bg-opacity-75 px-2 py-1 rounded">
          © Mapbox © OpenStreetMap
        </div>
      </div>

      {/* Destination Info Popup */}
      {selectedDestination && (
        <div className="absolute bottom-4 left-4 z-20">
          <Card className="w-80 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">{selectedDestination.name}</h3>
                <button onClick={() => setSelectedDestination(null)} className="text-gray-400 hover:text-gray-600">
                  ×
                </button>
              </div>

              <div className="space-y-2 text-sm">
                <p className="text-gray-600 line-clamp-2">{selectedDestination.description}</p>
                <div>
                  <span className="font-medium">Location:</span> {selectedDestination.location.district}
                </div>
                <div>
                  <span className="font-medium">Category:</span> {selectedDestination.category}
                </div>
                <div>
                  <span className="font-medium">Entry Fee:</span> ₹{selectedDestination.entryFee || 0}
                </div>
                <div>
                  <span className="font-medium">Rating:</span> {selectedDestination.rating}/5
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <Button size="sm" className="flex-1">
                  Book Now
                </Button>
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

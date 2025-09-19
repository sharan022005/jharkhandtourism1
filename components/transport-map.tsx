"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Navigation, Bus, Car, Train, Phone } from "lucide-react"
import type { Vehicle } from "@/lib/models"

interface TransportMapProps {
  vehicles?: Vehicle[]
  onVehicleBook?: (vehicleId: string) => void
  className?: string
}

export function TransportMap({ vehicles = [], onVehicleBook, className = "" }: TransportMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null)
  const [liveVehicles, setLiveVehicles] = useState<Vehicle[]>(vehicles)
  const [mapLoaded, setMapLoaded] = useState(false)

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await fetch("/api/transport/vehicles?available=true")
        if (response.ok) {
          const data = await response.json()
          setLiveVehicles(data)
          console.log("[v0] Fetched live vehicles:", data.length)
        }
      } catch (error) {
        console.error("[v0] Error fetching vehicles:", error)
      }
    }

    fetchVehicles()

    if (mapRef.current && !mapLoaded) {
      console.log("[v0] Initializing transport map with Mapbox GL JS")

      // Simulate map loading
      setTimeout(() => {
        setMapLoaded(true)
        console.log("[v0] Transport map loaded with vehicle tracking")
      }, 1000)
    }

    const interval = setInterval(() => {
      fetchVehicles()
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [mapLoaded])

  const getVehicleIcon = (type: string) => {
    switch (type) {
      case "bus":
        return <Bus className="h-4 w-4" />
      case "taxi":
      case "car":
        return <Car className="h-4 w-4" />
      case "train":
        return <Train className="h-4 w-4" />
      default:
        return <Navigation className="h-4 w-4" />
    }
  }

  const getStatusColor = (isAvailable: boolean) => {
    return isAvailable ? "bg-green-500" : "bg-red-500"
  }

  const handleVehicleBook = (vehicleId: string) => {
    if (onVehicleBook) {
      onVehicleBook(vehicleId)
    }
    setSelectedVehicle(null)
  }

  return (
    <div className={`relative w-full h-full bg-gray-100 rounded-lg overflow-hidden ${className}`}>
      {/* Map Container */}
      <div
        ref={mapRef}
        className="w-full h-full min-h-[400px] bg-gradient-to-br from-green-100 to-blue-100 relative"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23e5e7eb' fillOpacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      >
        {!mapLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <Navigation className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Loading Transport Map</h3>
              <p className="text-sm text-muted-foreground">Connecting to live vehicle tracking...</p>
            </div>
          </div>
        )}

        {/* Map Controls */}
        <div className="absolute top-4 right-4 z-10 space-y-2">
          <div className="bg-white rounded-lg shadow-lg p-2">
            <Button variant="ghost" size="sm">
              <MapPin className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Vehicle Markers */}
        {mapLoaded &&
          liveVehicles.map((vehicle, index) => (
            <div
              key={vehicle._id?.toString()}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{
                left: `${20 + ((index * 15) % 60)}%`,
                top: `${30 + ((index * 10) % 40)}%`,
              }}
              onClick={() => setSelectedVehicle(vehicle)}
            >
              <div
                className={`p-2 rounded-full text-white shadow-lg ${getStatusColor(vehicle.isAvailable)} hover:scale-110 transition-transform`}
              >
                {getVehicleIcon(vehicle.type)}
              </div>

              {/* Vehicle ID Label */}
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded text-xs font-medium shadow-md">
                {vehicle.licenseNumber}
              </div>
            </div>
          ))}

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-4">
          <h4 className="font-medium mb-2 text-sm">Vehicle Status</h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span>Busy</span>
            </div>
          </div>
        </div>

        {/* Mapbox Attribution */}
        <div className="absolute bottom-2 right-2 text-xs text-gray-500 bg-white bg-opacity-75 px-2 py-1 rounded">
          © Mapbox © OpenStreetMap
        </div>
      </div>

      {/* Vehicle Info Popup */}
      {selectedVehicle && (
        <div className="absolute top-4 left-4 z-20">
          <Card className="w-80 shadow-lg">
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {getVehicleIcon(selectedVehicle.type)}
                  <span className="font-medium">{selectedVehicle.model}</span>
                </div>
                <button onClick={() => setSelectedVehicle(null)} className="text-gray-400 hover:text-gray-600">
                  ×
                </button>
              </div>

              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium">License:</span> {selectedVehicle.licenseNumber}
                </div>
                <div>
                  <span className="font-medium">Capacity:</span> {selectedVehicle.capacity} passengers
                </div>
                <div>
                  <span className="font-medium">Rate:</span> ₹{selectedVehicle.pricePerKm}/km
                </div>
                <div>
                  <span className="font-medium">Driver:</span> {selectedVehicle.driverName}
                </div>
                <div>
                  <span className="font-medium">Rating:</span> {selectedVehicle.rating}/5
                </div>
                <div>
                  <span className="font-medium">Amenities:</span> {selectedVehicle.amenities.join(", ")}
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <Button
                  size="sm"
                  className="flex-1"
                  disabled={!selectedVehicle.isAvailable}
                  onClick={() => handleVehicleBook(selectedVehicle._id?.toString() || "")}
                >
                  {selectedVehicle.isAvailable ? "Book Now" : "Not Available"}
                </Button>
                <Button variant="outline" size="sm" className="bg-transparent">
                  <Phone className="h-3 w-3 mr-1" />
                  Call
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

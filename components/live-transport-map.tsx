"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { MapPin, Navigation, Bus, Car, Train } from "lucide-react"

interface Vehicle {
  id: string
  type: "bus" | "taxi" | "train" | "auto"
  route: string
  currentLocation: {
    lat: number
    lng: number
    address: string
  }
  destination: string
  eta: string
  capacity: number
  occupied: number
  fare: number
  driver: {
    name: string
    phone: string
    rating: number
  }
  status: "active" | "delayed" | "offline"
  lastUpdated: Date
}

interface LiveTransportMapProps {
  vehicles: Vehicle[]
}

export function LiveTransportMap({ vehicles }: LiveTransportMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null)

  // Mock Mapbox implementation (in real app, this would use actual Mapbox GL JS)
  useEffect(() => {
    if (!mapRef.current) return

    // This would be replaced with actual Mapbox initialization
    console.log("[v0] Initializing map with vehicles:", vehicles.length)

    // Simulate map loading
    const timer = setTimeout(() => {
      console.log("[v0] Map loaded with vehicle markers")
    }, 1000)

    return () => clearTimeout(timer)
  }, [vehicles])

  const getVehicleIcon = (type: string) => {
    switch (type) {
      case "bus":
        return <Bus className="h-4 w-4" />
      case "taxi":
        return <Car className="h-4 w-4" />
      case "train":
        return <Train className="h-4 w-4" />
      case "auto":
        return <Car className="h-4 w-4" />
      default:
        return <Navigation className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500"
      case "delayed":
        return "bg-yellow-500"
      case "offline":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="relative w-full h-full bg-gray-100 rounded-lg overflow-hidden">
      {/* Mock Map Background */}
      <div
        ref={mapRef}
        className="w-full h-full bg-gradient-to-br from-green-100 to-blue-100 relative"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23e5e7eb' fillOpacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      >
        {/* Map Controls */}
        <div className="absolute top-4 right-4 z-10 space-y-2">
          <div className="bg-white rounded-lg shadow-lg p-2">
            <button className="p-2 hover:bg-gray-100 rounded">
              <MapPin className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Vehicle Markers */}
        {vehicles.map((vehicle, index) => (
          <div
            key={vehicle.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{
              left: `${20 + ((index * 15) % 60)}%`,
              top: `${30 + ((index * 10) % 40)}%`,
            }}
            onClick={() => setSelectedVehicle(vehicle)}
          >
            <div
              className={`p-2 rounded-full text-white shadow-lg ${getStatusColor(vehicle.status)} hover:scale-110 transition-transform`}
            >
              {getVehicleIcon(vehicle.type)}
            </div>

            {/* Vehicle ID Label */}
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded text-xs font-medium shadow-md">
              {vehicle.id}
            </div>
          </div>
        ))}

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-4">
          <h4 className="font-medium mb-2 text-sm">Vehicle Status</h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>Active</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span>Delayed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span>Offline</span>
            </div>
          </div>
        </div>

        {/* Mapbox Attribution (Mock) */}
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
                  <span className="font-medium">{selectedVehicle.id}</span>
                </div>
                <button onClick={() => setSelectedVehicle(null)} className="text-gray-400 hover:text-gray-600">
                  ×
                </button>
              </div>

              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium">Route:</span> {selectedVehicle.route}
                </div>
                <div>
                  <span className="font-medium">Current Location:</span> {selectedVehicle.currentLocation.address}
                </div>
                <div>
                  <span className="font-medium">ETA:</span> {selectedVehicle.eta}
                </div>
                <div>
                  <span className="font-medium">Occupancy:</span> {selectedVehicle.occupied}/{selectedVehicle.capacity}
                </div>
                <div>
                  <span className="font-medium">Fare:</span> ₹{selectedVehicle.fare}
                </div>
                <div>
                  <span className="font-medium">Driver:</span> {selectedVehicle.driver.name}
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <button className="flex-1 bg-orange-500 text-white py-2 px-4 rounded text-sm hover:bg-orange-600">
                  Book Now
                </button>
                <button className="flex-1 border border-gray-300 py-2 px-4 rounded text-sm hover:bg-gray-50">
                  Call Driver
                </button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

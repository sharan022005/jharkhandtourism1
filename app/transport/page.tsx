"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { MapPin, Navigation, Bus, Car, Train, Clock, Users, Phone, RefreshCw, Filter } from "lucide-react"
import { LiveTransportMap } from "@/components/live-transport-map"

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

export default function TransportPage() {
  const [selectedVehicleType, setSelectedVehicleType] = useState("all")
  const [selectedRoute, setSelectedRoute] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // Mock real-time vehicle data
  const mockVehicles: Vehicle[] = [
    {
      id: "BUS001",
      type: "bus",
      route: "Ranchi - Betla National Park",
      currentLocation: {
        lat: 23.3441,
        lng: 85.3096,
        address: "Near Ranchi Railway Station",
      },
      destination: "Betla National Park",
      eta: "2h 30m",
      capacity: 45,
      occupied: 32,
      fare: 150,
      driver: {
        name: "Rajesh Kumar",
        phone: "+91 9876543210",
        rating: 4.5,
      },
      status: "active",
      lastUpdated: new Date(),
    },
    {
      id: "TAXI002",
      type: "taxi",
      route: "Ranchi - Netarhat",
      currentLocation: {
        lat: 23.3629,
        lng: 85.3371,
        address: "Harmu Road, Ranchi",
      },
      destination: "Netarhat Hill Station",
      eta: "3h 15m",
      capacity: 4,
      occupied: 2,
      fare: 2500,
      driver: {
        name: "Amit Singh",
        phone: "+91 9876543211",
        rating: 4.8,
      },
      status: "active",
      lastUpdated: new Date(),
    },
    {
      id: "BUS003",
      type: "bus",
      route: "Ranchi - Hundru Falls",
      currentLocation: {
        lat: 23.4241,
        lng: 85.6142,
        address: "Tatisilwai, Ranchi",
      },
      destination: "Hundru Falls",
      eta: "45m",
      capacity: 35,
      occupied: 28,
      fare: 80,
      driver: {
        name: "Suresh Mahto",
        phone: "+91 9876543212",
        rating: 4.2,
      },
      status: "active",
      lastUpdated: new Date(),
    },
    {
      id: "AUTO004",
      type: "auto",
      route: "Local Ranchi",
      currentLocation: {
        lat: 23.3441,
        lng: 85.3096,
        address: "Main Road, Ranchi",
      },
      destination: "Available for hire",
      eta: "Available",
      capacity: 3,
      occupied: 0,
      fare: 15,
      driver: {
        name: "Ravi Das",
        phone: "+91 9876543213",
        rating: 4.0,
      },
      status: "active",
      lastUpdated: new Date(),
    },
    {
      id: "TRAIN005",
      type: "train",
      route: "Ranchi - Deoghar",
      currentLocation: {
        lat: 23.3441,
        lng: 85.3096,
        address: "Ranchi Junction",
      },
      destination: "Deoghar",
      eta: "4h 20m",
      capacity: 200,
      occupied: 156,
      fare: 120,
      driver: {
        name: "Railway Staff",
        phone: "+91 139",
        rating: 4.3,
      },
      status: "delayed",
      lastUpdated: new Date(),
    },
  ]

  useEffect(() => {
    setVehicles(mockVehicles)

    // Simulate real-time updates
    const interval = setInterval(() => {
      setVehicles((prevVehicles) =>
        prevVehicles.map((vehicle) => ({
          ...vehicle,
          lastUpdated: new Date(),
          // Simulate small location changes
          currentLocation: {
            ...vehicle.currentLocation,
            lat: vehicle.currentLocation.lat + (Math.random() - 0.5) * 0.001,
            lng: vehicle.currentLocation.lng + (Math.random() - 0.5) * 0.001,
          },
        })),
      )
    }, 10000) // Update every 10 seconds

    return () => clearInterval(interval)
  }, [])

  const vehicleTypes = [
    { value: "all", label: "All Vehicles", icon: <Navigation className="h-4 w-4" /> },
    { value: "bus", label: "Buses", icon: <Bus className="h-4 w-4" /> },
    { value: "taxi", label: "Taxis", icon: <Car className="h-4 w-4" /> },
    { value: "train", label: "Trains", icon: <Train className="h-4 w-4" /> },
    { value: "auto", label: "Auto Rickshaw", icon: <Car className="h-4 w-4" /> },
  ]

  const routes = [
    "All Routes",
    "Ranchi - Betla National Park",
    "Ranchi - Netarhat",
    "Ranchi - Hundru Falls",
    "Ranchi - Deoghar",
    "Local Ranchi",
  ]

  const filteredVehicles = vehicles.filter((vehicle) => {
    const matchesType = selectedVehicleType === "all" || vehicle.type === selectedVehicleType
    const matchesRoute = !selectedRoute || selectedRoute === "All Routes" || vehicle.route === selectedRoute
    const matchesSearch =
      vehicle.route.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.id.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesType && matchesRoute && matchesSearch
  })

  const refreshData = () => {
    setIsLoading(true)
    setTimeout(() => {
      setVehicles([...mockVehicles])
      setIsLoading(false)
    }, 1000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "delayed":
        return "bg-yellow-100 text-yellow-800"
      case "offline":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getVehicleIcon = (type: string) => {
    switch (type) {
      case "bus":
        return <Bus className="h-5 w-5" />
      case "taxi":
        return <Car className="h-5 w-5" />
      case "train":
        return <Train className="h-5 w-5" />
      case "auto":
        return <Car className="h-5 w-5" />
      default:
        return <Navigation className="h-5 w-5" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Live Transport Map</h1>
          <p className="text-gray-600">Track vehicles in real-time across Jharkhand</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Section */}
          <div className="lg:col-span-2">
            <Card className="h-[600px]">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Live Vehicle Tracking
                  </CardTitle>
                  <Button variant="outline" size="sm" onClick={refreshData} disabled={isLoading}>
                    <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
                    Refresh
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0 h-[500px]">
                <LiveTransportMap vehicles={filteredVehicles} />
              </CardContent>
            </Card>
          </div>

          {/* Filters and Vehicle List */}
          <div className="space-y-6">
            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Search</Label>
                  <Input
                    placeholder="Search routes or vehicles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Vehicle Type</Label>
                  <Select value={selectedVehicleType} onValueChange={setSelectedVehicleType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {vehicleTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center gap-2">
                            {type.icon}
                            {type.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Route</Label>
                  <Select value={selectedRoute} onValueChange={setSelectedRoute}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select route" />
                    </SelectTrigger>
                    <SelectContent>
                      {routes.map((route) => (
                        <SelectItem key={route} value={route}>
                          {route}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Vehicle List */}
            <Card>
              <CardHeader>
                <CardTitle>Active Vehicles ({filteredVehicles.length})</CardTitle>
                <CardDescription>Real-time vehicle information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 max-h-[400px] overflow-y-auto">
                {filteredVehicles.map((vehicle) => (
                  <div key={vehicle.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getVehicleIcon(vehicle.type)}
                        <span className="font-medium">{vehicle.id}</span>
                      </div>
                      <Badge className={getStatusColor(vehicle.status)}>{vehicle.status}</Badge>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600">{vehicle.route}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600">ETA: {vehicle.eta}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600">
                          {vehicle.occupied}/{vehicle.capacity} passengers
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="font-medium text-orange-600">₹{vehicle.fare}</span>
                        <div className="flex items-center gap-1">
                          <Phone className="h-3 w-3 text-gray-400" />
                          <span className="text-xs text-gray-500">{vehicle.driver.phone}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        Track
                      </Button>
                      <Button size="sm" className="flex-1">
                        Book
                      </Button>
                    </div>
                  </div>
                ))}

                {filteredVehicles.length === 0 && (
                  <div className="text-center py-8 text-gray-500">No vehicles found matching your criteria</div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

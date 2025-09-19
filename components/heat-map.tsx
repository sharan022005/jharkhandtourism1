"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { VisitorStats } from "@/lib/models"

interface HeatMapProps {
  className?: string
}

export function HeatMap({ className = "" }: HeatMapProps) {
  const [visitorData, setVisitorData] = useState<VisitorStats[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchVisitorData = async () => {
      try {
        const response = await fetch("/api/stats/heatmap")
        if (response.ok) {
          const data = await response.json()
          setVisitorData(data)
        } else {
          // Fallback to mock data if API not available
          const mockData: VisitorStats[] = [
            {
              _id: "1",
              date: new Date(),
              visitors: 150,
              location: { latitude: 23.3441, longitude: 85.3096 },
              source: "website",
            },
            {
              _id: "2",
              date: new Date(),
              visitors: 89,
              location: { latitude: 23.6693, longitude: 86.1511 },
              source: "mobile",
            },
            {
              _id: "3",
              date: new Date(),
              visitors: 234,
              location: { latitude: 22.7868, longitude: 86.1545 },
              source: "direct",
            },
          ]
          setVisitorData(mockData)
        }
      } catch (error) {
        console.error("[v0] Error fetching visitor data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchVisitorData()
  }, [])

  const getHeatIntensity = (visitors: number) => {
    if (visitors > 200) return "bg-red-500"
    if (visitors > 100) return "bg-orange-500"
    if (visitors > 50) return "bg-yellow-500"
    return "bg-green-500"
  }

  if (loading) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle>Visitor Heat Map</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-gray-100 rounded-lg animate-pulse flex items-center justify-center">
            <p className="text-gray-500">Loading heat map data...</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Visitor Heat Map</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative h-64 bg-gray-50 rounded-lg overflow-hidden">
          {/* Map Background */}
          <div
            className="w-full h-full bg-gradient-to-br from-green-50 to-blue-50"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23e5e7eb' fillOpacity='0.2'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`,
            }}
          >
            {/* Heat Points */}
            {visitorData.map((point, index) => (
              <div
                key={point._id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${30 + ((index * 25) % 40)}%`,
                  top: `${25 + ((index * 20) % 50)}%`,
                }}
              >
                <div
                  className={`w-8 h-8 rounded-full ${getHeatIntensity(point.visitors)} opacity-70 animate-pulse`}
                  title={`${point.visitors} visitors`}
                />
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-medium bg-white px-1 rounded shadow">
                  {point.visitors}
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="absolute bottom-2 left-2 bg-white rounded p-2 shadow-sm">
            <div className="text-xs font-medium mb-1">Visitors</div>
            <div className="flex items-center gap-2 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span>Low</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <span>Med</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span>High</span>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold">{visitorData.reduce((sum, point) => sum + point.visitors, 0)}</div>
            <div className="text-xs text-gray-600">Total Visitors</div>
          </div>
          <div>
            <div className="text-lg font-semibold">{visitorData.length}</div>
            <div className="text-xs text-gray-600">Active Locations</div>
          </div>
          <div>
            <div className="text-lg font-semibold">
              {Math.round(visitorData.reduce((sum, point) => sum + point.visitors, 0) / visitorData.length)}
            </div>
            <div className="text-xs text-gray-600">Avg per Location</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

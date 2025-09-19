import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { DashboardStats } from "@/lib/models"

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase()

    // Get total counts
    const [totalDestinations, totalBookings, totalUsers, bookings, destinations] = await Promise.all([
      db.collection("destinations").countDocuments({ isActive: true }),
      db.collection("bookings").countDocuments(),
      db.collection("users").countDocuments(),
      db.collection("bookings").find({ status: "completed" }).toArray(),
      db.collection("destinations").find({ isActive: true }).sort({ rating: -1 }).limit(5).toArray(),
    ])

    // Calculate total revenue
    const totalRevenue = bookings.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0)

    // Get monthly visitors (last 12 months)
    const monthlyVisitors = Array(12).fill(0)
    const currentDate = new Date()

    for (let i = 0; i < 12; i++) {
      const monthStart = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1)
      const monthEnd = new Date(currentDate.getFullYear(), currentDate.getMonth() - i + 1, 0)

      const monthlyCount = await db.collection("bookings").countDocuments({
        createdAt: { $gte: monthStart, $lte: monthEnd },
      })

      monthlyVisitors[11 - i] = monthlyCount
    }

    // Popular destinations
    const popularDestinations = destinations.map((dest) => ({
      name: dest.name,
      visits: dest.reviews?.length || 0,
    }))

    // Revenue by month (last 12 months)
    const revenueByMonth = Array(12).fill(0)
    for (let i = 0; i < 12; i++) {
      const monthStart = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1)
      const monthEnd = new Date(currentDate.getFullYear(), currentDate.getMonth() - i + 1, 0)

      const monthlyBookings = await db
        .collection("bookings")
        .find({
          createdAt: { $gte: monthStart, $lte: monthEnd },
          status: "completed",
        })
        .toArray()

      revenueByMonth[11 - i] = monthlyBookings.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0)
    }

    const stats: DashboardStats = {
      totalDestinations,
      totalBookings,
      totalRevenue,
      totalUsers,
      monthlyVisitors,
      popularDestinations,
      revenueByMonth,
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error("Error fetching dashboard stats:", error)
    return NextResponse.json({ error: "Failed to fetch dashboard stats" }, { status: 500 })
  }
}

import type { ObjectId } from "mongodb"

// User Models
export interface User {
  _id?: ObjectId
  email: string
  name: string
  role: "tourist" | "seller" | "government" | "transport_provider"
  phone?: string
  address?: string
  verified: boolean
  password: string // Added password field for authentication
  createdAt: Date
  updatedAt: Date
}

// Destination Models
export interface Destination {
  _id?: ObjectId
  name: string
  description: string
  location: {
    latitude: number
    longitude: number
    address: string
    district: string
    state: string
  }
  category: string
  images: string[]
  amenities: string[]
  entryFee?: number
  timings: {
    open: string
    close: string
  }
  bestTimeToVisit: string[]
  rating: number
  reviews: Review[]
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

// Product Models (for marketplace)
export interface Product {
  _id?: ObjectId
  sellerId: ObjectId
  name: string
  description: string
  category: string
  price: number
  images: string[]
  stock: number
  location: string
  tags: string[]
  rating: number
  reviews: Review[]
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

// Booking Models
export interface Booking {
  _id?: ObjectId
  userId: ObjectId
  type: "destination" | "transport" | "product"
  itemId: ObjectId
  bookingDate: Date
  visitDate?: Date
  guests?: number
  totalAmount: number
  status: "pending" | "confirmed" | "cancelled" | "completed"
  paymentStatus: "pending" | "paid" | "refunded"
  paymentId?: string
  specialRequests?: string
  createdAt: Date
  updatedAt: Date
}

// Transport Models
export interface Vehicle {
  _id?: ObjectId
  providerId: ObjectId
  type: "car" | "bus" | "taxi" | "auto"
  model: string
  capacity: number
  pricePerKm: number
  currentLocation: {
    latitude: number
    longitude: number
  }
  isAvailable: boolean
  rating: number
  amenities: string[]
  images: string[]
  licenseNumber: string
  driverName: string
  driverPhone: string
  createdAt: Date
  updatedAt: Date
}

// Order Models
export interface Order {
  _id?: ObjectId
  buyerId: ObjectId
  sellerId: ObjectId
  products: {
    productId: ObjectId
    quantity: number
    price: number
  }[]
  totalAmount: number
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled"
  shippingAddress: {
    street: string
    city: string
    state: string
    pincode: string
    phone: string
  }
  paymentStatus: "pending" | "paid" | "refunded"
  paymentId?: string
  trackingId?: string
  createdAt: Date
  updatedAt: Date
}

// Review Models
export interface Review {
  _id?: ObjectId
  userId: ObjectId
  userName: string
  rating: number
  comment: string
  images?: string[]
  createdAt: Date
}

// Itinerary Models
export interface Itinerary {
  _id?: ObjectId
  userId: ObjectId
  title: string
  description: string
  duration: number // in days
  destinations: {
    destinationId: ObjectId
    day: number
    timeSlot: string
    notes?: string
  }[]
  estimatedCost: number
  isPublic: boolean
  likes: number
  createdAt: Date
  updatedAt: Date
}

// Chat Models
export interface ChatMessage {
  _id?: ObjectId
  userId?: ObjectId
  message: string
  response: string
  timestamp: Date
  sessionId: string
}

// Analytics Models
export interface VisitorStats {
  _id?: ObjectId
  date: Date
  destinationId?: ObjectId
  visitors: number
  location: {
    latitude: number
    longitude: number
  }
  source: "website" | "mobile" | "direct"
}

export interface DashboardStats {
  totalDestinations: number
  totalBookings: number
  totalRevenue: number
  totalUsers: number
  monthlyVisitors: number[]
  popularDestinations: {
    name: string
    visits: number
  }[]
  revenueByMonth: number[]
}

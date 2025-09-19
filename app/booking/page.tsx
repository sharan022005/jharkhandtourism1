"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Users, MapPin, Clock, CreditCard, Shield, CheckCircle } from "lucide-react"

export default function BookingPage() {
  const [step, setStep] = useState(1)
  const [bookingData, setBookingData] = useState({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
    accommodation: "",
    activities: [],
    personalInfo: {
      name: "",
      email: "",
      phone: "",
      specialRequests: "",
    },
    payment: {
      method: "",
      cardNumber: "",
      expiryDate: "",
      cvv: "",
    },
  })

  const destinations = [
    { id: 1, name: "Betla National Park", price: "₹2,500/night" },
    { id: 2, name: "Hundru Falls", price: "₹1,800/night" },
    { id: 3, name: "Tribal Heritage Museum", price: "₹1,200/night" },
    { id: 4, name: "Deoghar Temple Complex", price: "₹2,000/night" },
  ]

  const activities = [
    { id: 1, name: "Wildlife Safari", price: "₹800" },
    { id: 2, name: "Tribal Village Tour", price: "₹600" },
    { id: 3, name: "Waterfall Trekking", price: "₹500" },
    { id: 4, name: "Cultural Performance", price: "₹400" },
  ]

  const handleNext = () => {
    if (step < 4) setStep(step + 1)
  }

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleBooking = () => {
    // Handle final booking submission
    console.log("Booking submitted:", bookingData)
    setStep(5) // Success step
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Book Your Jharkhand Experience</h1>
          <p className="text-gray-600">Plan your perfect trip to discover Jharkhand's beauty</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3, 4].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step >= stepNumber ? "bg-orange-600 text-white" : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {step > stepNumber ? <CheckCircle className="h-4 w-4" /> : stepNumber}
                </div>
                {stepNumber < 4 && (
                  <div className={`w-12 h-0.5 ${step > stepNumber ? "bg-orange-600" : "bg-gray-200"}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Choose Your Destination
              </CardTitle>
              <CardDescription>Select where you'd like to stay and visit</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {destinations.map((dest) => (
                  <Card
                    key={dest.id}
                    className={`cursor-pointer transition-all ${
                      bookingData.destination === dest.name ? "ring-2 ring-orange-600 bg-orange-50" : "hover:shadow-md"
                    }`}
                    onClick={() => setBookingData({ ...bookingData, destination: dest.name })}
                  >
                    <CardContent className="p-4">
                      <h3 className="font-semibold">{dest.name}</h3>
                      <p className="text-sm text-gray-600">{dest.price}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="checkIn">Check-in Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="checkIn"
                      type="date"
                      className="pl-10"
                      value={bookingData.checkIn}
                      onChange={(e) => setBookingData({ ...bookingData, checkIn: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="checkOut">Check-out Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="checkOut"
                      type="date"
                      className="pl-10"
                      value={bookingData.checkOut}
                      onChange={(e) => setBookingData({ ...bookingData, checkOut: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="guests">Number of Guests</Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="guests"
                      type="number"
                      min="1"
                      max="10"
                      className="pl-10"
                      value={bookingData.guests}
                      onChange={(e) => setBookingData({ ...bookingData, guests: Number.parseInt(e.target.value) })}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Select Activities
              </CardTitle>
              <CardDescription>Choose activities to enhance your experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activities.map((activity) => (
                  <Card key={activity.id} className="cursor-pointer transition-all hover:shadow-md">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">{activity.name}</h3>
                          <p className="text-sm text-gray-600">{activity.price}</p>
                        </div>
                        <input
                          type="checkbox"
                          className="rounded"
                          onChange={(e) => {
                            if (e.target.checked) {
                              setBookingData({
                                ...bookingData,
                                activities: [...bookingData.activities, activity.name],
                              })
                            } else {
                              setBookingData({
                                ...bookingData,
                                activities: bookingData.activities.filter((a) => a !== activity.name),
                              })
                            }
                          }}
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Please provide your details for the booking</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter your full name"
                    value={bookingData.personalInfo.name}
                    onChange={(e) =>
                      setBookingData({
                        ...bookingData,
                        personalInfo: { ...bookingData.personalInfo, name: e.target.value },
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={bookingData.personalInfo.email}
                    onChange={(e) =>
                      setBookingData({
                        ...bookingData,
                        personalInfo: { ...bookingData.personalInfo, email: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={bookingData.personalInfo.phone}
                  onChange={(e) =>
                    setBookingData({
                      ...bookingData,
                      personalInfo: { ...bookingData.personalInfo, phone: e.target.value },
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="requests">Special Requests (Optional)</Label>
                <Textarea
                  id="requests"
                  placeholder="Any special requirements or requests..."
                  value={bookingData.personalInfo.specialRequests}
                  onChange={(e) =>
                    setBookingData({
                      ...bookingData,
                      personalInfo: { ...bookingData.personalInfo, specialRequests: e.target.value },
                    })
                  }
                />
              </div>
            </CardContent>
          </Card>
        )}

        {step === 4 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Payment Information
              </CardTitle>
              <CardDescription>Secure payment processing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Booking Summary */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-3">Booking Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Destination:</span>
                    <span>{bookingData.destination}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Dates:</span>
                    <span>
                      {bookingData.checkIn} to {bookingData.checkOut}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Guests:</span>
                    <span>{bookingData.guests}</span>
                  </div>
                  {bookingData.activities.length > 0 && (
                    <div className="flex justify-between">
                      <span>Activities:</span>
                      <span>{bookingData.activities.length} selected</span>
                    </div>
                  )}
                  <hr className="my-2" />
                  <div className="flex justify-between font-semibold">
                    <span>Total:</span>
                    <span>₹8,500</span>
                  </div>
                </div>
              </div>

              {/* Payment Form */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Payment Method</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="card">Credit/Debit Card</SelectItem>
                      <SelectItem value="upi">UPI</SelectItem>
                      <SelectItem value="netbanking">Net Banking</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={bookingData.payment.cardNumber}
                      onChange={(e) =>
                        setBookingData({
                          ...bookingData,
                          payment: { ...bookingData.payment, cardNumber: e.target.value },
                        })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="expiryDate">Expiry Date</Label>
                    <Input
                      id="expiryDate"
                      placeholder="MM/YY"
                      value={bookingData.payment.expiryDate}
                      onChange={(e) =>
                        setBookingData({
                          ...bookingData,
                          payment: { ...bookingData.payment, expiryDate: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    placeholder="123"
                    className="w-24"
                    value={bookingData.payment.cvv}
                    onChange={(e) =>
                      setBookingData({
                        ...bookingData,
                        payment: { ...bookingData.payment, cvv: e.target.value },
                      })
                    }
                  />
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Shield className="h-4 w-4" />
                  <span>Your payment information is secure and encrypted</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 5 && (
          <Card>
            <CardContent className="text-center py-12">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
              <p className="text-gray-600 mb-6">
                Your booking has been successfully confirmed. You will receive a confirmation email shortly.
              </p>
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <p className="text-sm text-gray-600">Booking Reference</p>
                <p className="text-lg font-mono font-semibold">JH-2024-001234</p>
              </div>
              <Button onClick={() => (window.location.href = "/")}>Return to Home</Button>
            </CardContent>
          </Card>
        )}

        {/* Navigation Buttons */}
        {step < 5 && (
          <div className="flex justify-between mt-8">
            <Button variant="outline" onClick={handlePrevious} disabled={step === 1}>
              Previous
            </Button>
            <Button onClick={step === 4 ? handleBooking : handleNext}>
              {step === 4 ? "Complete Booking" : "Next"}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

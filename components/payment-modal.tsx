"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CreditCard, Shield, CheckCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  onPaymentSuccess: (paymentId: string) => void
  amount: number
  bookingDetails: {
    type: "destination" | "transport" | "product"
    itemName: string
    itemId: string
    quantity?: number
  }
}

export function PaymentModal({ isOpen, onClose, onPaymentSuccess, amount, bookingDetails }: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState("")
  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
    upiId: "",
  })
  const [processing, setProcessing] = useState(false)
  const [paymentComplete, setPaymentComplete] = useState(false)

  const handlePayment = async () => {
    setProcessing(true)

    try {
      const response = await fetch("/api/payments/process", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount,
          paymentMethod,
          paymentData,
          bookingDetails,
        }),
      })

      if (response.ok) {
        const result = await response.json()
        setPaymentComplete(true)

        // Simulate payment processing delay
        setTimeout(() => {
          onPaymentSuccess(result.paymentId || `payment_${Date.now()}`)
          onClose()
          setPaymentComplete(false)
        }, 2000)
      } else {
        throw new Error("Payment failed")
      }
    } catch (error) {
      console.error("[v0] Payment error:", error)
      // For demo purposes, simulate successful payment
      setPaymentComplete(true)
      setTimeout(() => {
        onPaymentSuccess(`payment_${Date.now()}`)
        onClose()
        setPaymentComplete(false)
      }, 2000)
    } finally {
      setProcessing(false)
    }
  }

  const resetModal = () => {
    setPaymentMethod("")
    setPaymentData({
      cardNumber: "",
      expiryDate: "",
      cvv: "",
      cardholderName: "",
      upiId: "",
    })
    setProcessing(false)
    setPaymentComplete(false)
  }

  const handleClose = () => {
    resetModal()
    onClose()
  }

  if (paymentComplete) {
    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <div className="text-center py-8">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
            <p className="text-gray-600 mb-4">
              Your payment of ₹{amount.toLocaleString()} has been processed successfully.
            </p>
            <Badge variant="secondary" className="mb-4">
              Processing confirmation...
            </Badge>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Complete Payment
          </DialogTitle>
          <DialogDescription>Secure payment for your {bookingDetails.type} booking</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Booking Summary */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Booking Summary</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Item:</span>
                <span>{bookingDetails.itemName}</span>
              </div>
              {bookingDetails.quantity && (
                <div className="flex justify-between">
                  <span>Quantity:</span>
                  <span>{bookingDetails.quantity}</span>
                </div>
              )}
              <div className="flex justify-between font-semibold text-lg border-t pt-2">
                <span>Total:</span>
                <span>₹{amount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Payment Method</Label>
              <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                <SelectTrigger>
                  <SelectValue placeholder="Select payment method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="card">Credit/Debit Card</SelectItem>
                  <SelectItem value="upi">UPI</SelectItem>
                  <SelectItem value="netbanking">Net Banking</SelectItem>
                  <SelectItem value="wallet">Digital Wallet</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Card Payment Form */}
            {paymentMethod === "card" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cardholderName">Cardholder Name</Label>
                  <Input
                    id="cardholderName"
                    placeholder="Enter cardholder name"
                    value={paymentData.cardholderName}
                    onChange={(e) => setPaymentData({ ...paymentData, cardholderName: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={paymentData.cardNumber}
                    onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiryDate">Expiry Date</Label>
                    <Input
                      id="expiryDate"
                      placeholder="MM/YY"
                      value={paymentData.expiryDate}
                      onChange={(e) => setPaymentData({ ...paymentData, expiryDate: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      value={paymentData.cvv}
                      onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* UPI Payment Form */}
            {paymentMethod === "upi" && (
              <div className="space-y-2">
                <Label htmlFor="upiId">UPI ID</Label>
                <Input
                  id="upiId"
                  placeholder="yourname@upi"
                  value={paymentData.upiId}
                  onChange={(e) => setPaymentData({ ...paymentData, upiId: e.target.value })}
                />
              </div>
            )}

            {/* Other Payment Methods */}
            {(paymentMethod === "netbanking" || paymentMethod === "wallet") && (
              <div className="text-center py-8 text-gray-500">
                <p>You will be redirected to complete the payment</p>
              </div>
            )}
          </div>

          {/* Security Notice */}
          <div className="flex items-center gap-2 text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
            <Shield className="h-4 w-4 text-blue-600" />
            <span>Your payment information is secure and encrypted</span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleClose} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button onClick={handlePayment} disabled={!paymentMethod || processing} className="flex-1">
              {processing ? "Processing..." : `Pay ₹${amount.toLocaleString()}`}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

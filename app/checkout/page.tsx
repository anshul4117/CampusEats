"use client"

import { useContext, useState, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { AuthContext } from "@/app/client-layout"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function CheckoutPage() {
  const { user, cart, setCart, userOrders, setUserOrders } = useContext(AuthContext)
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const [isRedirecting, setIsRedirecting] = useState(false)

  useEffect(() => {
    if (!orderPlaced && (!user || cart.length === 0)) {
      setIsRedirecting(true)
      router.push("/menu")
    }
  }, [user, cart.length, orderPlaced, router])

  if (isRedirecting) return null

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handlePayment = async () => {
    try {
      setLoading(true)
      // Simulate Razorpay payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Payment success - show success state
      setOrderPlaced(true)

      // Add new order to userOrders
      setUserOrders([
        ...userOrders,
        {
          id: `ORD${Math.floor(Math.random() * 100000)}`,
          date: new Date().toISOString().slice(0, 10),
          student: user?.email || "Guest",
          items: cart.map((item) => ({ name: item.name, quantity: item.quantity, price: item.price })),
          total,
          status: "Pending",
          estimatedTime: "20 mins",
        },
      ])

      // Clear cart after a delay
      setTimeout(() => {
        setCart([])
        router.push("/orders")
      }, 3000)
    } catch (error) {
      console.error("Payment error:", error)
      setLoading(false)
    }
  }

  if (orderPlaced) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20 flex items-center justify-center px-4">
          <div className="max-w-md w-full">
            <div className="rounded-lg border border-border bg-card p-8 text-center space-y-6">
              {/* Success checkmark */}
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                  <span className="text-3xl">✓</span>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-foreground">Order Confirmed!</h2>
                <p className="text-muted-foreground">Thank you for your order</p>
              </div>

              <div className="bg-secondary/50 rounded-lg p-4 space-y-2 text-left">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Order Amount</span>
                  <span className="font-semibold">₹{total}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Payment Status</span>
                  <span className="text-green-600 font-semibold">Paid</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery Time</span>
                  <span className="font-semibold">15-20 mins</span>
                </div>
              </div>

              <p className="text-sm text-muted-foreground">
                You will receive your order shortly. Check your orders page for updates.
              </p>

              <Link
                href="/orders"
                className="w-full rounded-lg bg-primary text-primary-foreground py-3 font-semibold hover:opacity-90 transition text-center block"
              >
                View Orders
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Delivery Details */}
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-lg border border-border bg-card p-6">
                <h2 className="text-xl font-bold text-foreground mb-4">Delivery Address</h2>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Full Address"
                    className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <input
                    type="text"
                    placeholder="Apartment, Suite, etc."
                    className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              <div className="rounded-lg border border-border bg-card p-6">
                <h2 className="text-xl font-bold text-foreground mb-4">Order Items</h2>
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between pb-3 border-b border-border last:border-0">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-medium">₹{item.price * item.quantity}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Payment Summary */}
            <div className="lg:col-span-1">
              <div className="rounded-lg border border-border bg-card p-6 sticky top-20 space-y-4">
                <h2 className="text-xl font-bold text-foreground">Payment</h2>
                <div className="space-y-3 border-b border-border pb-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">₹{total}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxes</span>
                    <span className="font-medium">₹0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className="font-medium">Free</span>
                  </div>
                </div>
                <div className="flex justify-between text-lg font-bold pb-4 border-b border-border">
                  <span>Total Amount</span>
                  <span className="text-primary">₹{total}</span>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={handlePayment}
                    disabled={loading}
                    className="w-full rounded-lg bg-primary text-primary-foreground py-3 font-semibold hover:opacity-90 disabled:opacity-50 transition"
                  >
                    {loading ? "Processing Payment..." : "Pay with Razorpay"}
                  </button>
                  <Link href="/menu" className="block text-center text-sm text-primary hover:underline">
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

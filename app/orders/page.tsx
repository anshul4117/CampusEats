"use client"

import { useContext, useEffect, useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer" // added Footer import
import { AuthContext } from "@/app/client-layout"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Clock, Zap, CheckCircle, Truck } from "lucide-react"

// Mock orders data
const ORDERS = [
  {
    id: "ORD001",
    date: "2024-01-15",
    items: [
      { name: "Margherita Pizza", quantity: 1, price: 250 },
      { name: "Mango Lassi", quantity: 2, price: 60 },
    ],
    total: 370,
    status: "Delivered" as const,
    estimatedTime: null,
  },
  {
    id: "ORD002",
    date: "2024-01-18",
    items: [{ name: "Veggie Burger", quantity: 2, price: 150 }],
    total: 300,
    status: "Ready" as const,
    estimatedTime: "10 mins",
  },
  {
    id: "ORD003",
    date: "2024-01-19",
    items: [
      { name: "Samosa Pair", quantity: 3, price: 40 },
      { name: "Gulab Jamun", quantity: 1, price: 80 },
    ],
    total: 200,
    status: "Preparing" as const,
    estimatedTime: "15 mins",
  },
  {
    id: "ORD004",
    date: "2024-01-20",
    items: [{ name: "Fresh Orange Juice", quantity: 1, price: 50 }],
    total: 50,
    status: "Pending" as const,
    estimatedTime: "20 mins",
  },
]

const STATUS_CONFIG = {
  Pending: { icon: Clock, color: "text-yellow-600", bg: "bg-yellow-100" },
  Preparing: { icon: Zap, color: "text-blue-600", bg: "bg-blue-100" },
  Ready: { icon: CheckCircle, color: "text-green-600", bg: "bg-green-100" },
  Delivered: { icon: Truck, color: "text-green-600", bg: "bg-green-100" },
}

export default function OrdersPage() {
  const { user, userOrders } = useContext(AuthContext)
  const router = useRouter()
  const [isRedirecting, setIsRedirecting] = useState(false)

  useEffect(() => {
    if (!user) {
      setIsRedirecting(true)
      router.push("/auth/login")
    }
  }, [user, router])

  if (isRedirecting) return null

  // Combine mock orders and user orders
  const allOrders = [...userOrders, ...ORDERS]

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Your Orders</h1>
            <p className="text-muted-foreground">Track your order status in real-time</p>
          </div>

          <div className="space-y-4">
            {allOrders.map((order) => {
              const statusConfig = STATUS_CONFIG[order.status]
              const StatusIcon = statusConfig.icon
              return (
                <div
                  key={order.id}
                  className="rounded-lg border border-border bg-card p-4 md:p-6 hover:shadow-md transition"
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Order Info */}
                    <div>
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Order ID</p>
                          <p className="font-bold text-lg">{order.id}</p>
                        </div>
                        <div
                          className={`flex items-center gap-2 ${statusConfig.color} px-3 py-1 rounded-full ${statusConfig.bg}`}
                        >
                          <StatusIcon className="h-4 w-4" />
                          <span className="text-sm font-semibold">{order.status}</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{order.date}</p>

                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <p key={idx} className="text-sm">
                            <span className="text-foreground">{item.name}</span>
                            <span className="text-muted-foreground"> x{item.quantity}</span>
                            <span className="float-right font-medium">₹{item.price * item.quantity}</span>
                          </p>
                        ))}
                      </div>
                    </div>

                    {/* Status & Time */}
                    <div className="flex flex-col justify-between">
                      {order.estimatedTime && (
                        <div className="rounded-lg bg-primary/10 p-4 border border-primary/20">
                          <p className="text-xs text-muted-foreground mb-1">Estimated Time</p>
                          <p className="text-2xl font-bold text-primary">{order.estimatedTime}</p>
                        </div>
                      )}

                      <div className="flex flex-col gap-2 mt-4 md:mt-0">
                        <div className="flex justify-between items-center pt-4 border-t border-border">
                          <span className="font-semibold">Total Amount</span>
                          <span className="text-lg font-bold text-primary">₹{order.total}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Want to order more?</p>
            <Link
              href="/menu"
              className="inline-flex rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition"
            >
              Browse Menu
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

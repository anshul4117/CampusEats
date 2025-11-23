"use client"

import { useContext, useEffect, useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer" // added Footer import
import { AuthContext } from "@/app/client-layout"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { TrendingUp, ShoppingBag, Clock, Users } from "lucide-react"

// Mock admin orders data
const ADMIN_ORDERS = [
  {
    id: "ORD001",
    student: "Rahul",
    items: "Pizza, Juice",
    total: 370,
    status: "Delivered" as const,
  },
  {
    id: "ORD002",
    student: "Priya",
    items: "Burger",
    total: 300,
    status: "Ready" as const,
  },
  {
    id: "ORD003",
    student: "Amit",
    items: "Samosa, Gulab Jamun",
    total: 200,
    status: "Preparing" as const,
  },
]

export default function AdminDashboard() {
  const { user, role, userOrders, setUserOrders } = useContext(AuthContext)
  const router = useRouter()
  const [isRedirecting, setIsRedirecting] = useState(false)

  useEffect(() => {
    if (!user || role !== "admin") {
      setIsRedirecting(true)
      router.push("/auth/login")
    }
  }, [user, role, router])

  if (isRedirecting) return null

  const metrics = [
    {
      label: "Total Orders",
      value: "1,248",
      icon: ShoppingBag,
      change: "+12%",
    },
    {
      label: "Revenue",
      value: "₹45,320",
      icon: TrendingUp,
      change: "+8%",
    },
    {
      label: "Active Orders",
      value: "23",
      icon: Clock,
      change: "↑ 5",
    },
    {
      label: "Total Users",
      value: "856",
      icon: Users,
      change: "+32",
    },
  ]

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage your canteen operations</p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metrics.map((metric, idx) => {
              const Icon = metric.icon
              return (
                <div key={idx} className="rounded-lg border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">{metric.label}</p>
                      <p className="text-3xl font-bold text-foreground mt-2">{metric.value}</p>
                    </div>
                    <div className="rounded-lg bg-primary/10 p-3">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <p className="text-xs text-green-600">{metric.change} from last month</p>
                </div>
              )
            })}
          </div>

          {/* Recent Orders */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-xl font-bold text-foreground mb-6">Recent Orders</h2>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold">Order ID</th>
                    <th className="text-left py-3 px-4 font-semibold">Student</th>
                    <th className="text-left py-3 px-4 font-semibold">Items</th>
                    <th className="text-left py-3 px-4 font-semibold">Amount</th>
                    <th className="text-left py-3 px-4 font-semibold">Status</th>
                    <th className="text-left py-3 px-4 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {(() => {
                    const allOrders = [...(userOrders || []), ...ADMIN_ORDERS]

                    const handleStatusChange = (id: string, newStatus: string) => {
                      // If the order exists in userOrders, update it; otherwise, add a copy into userOrders with updated status
                      setUserOrders((prev: any[]) => {
                        const exists = prev.find((o) => o.id === id)
                        if (exists) {
                          return prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
                        }

                        // Find base order in ADMIN_ORDERS
                        const base = ADMIN_ORDERS.find((o) => o.id === id)
                        if (base) {
                          const copy = { ...base, status: newStatus }
                          return [copy, ...prev]
                        }

                        return prev
                      })
                    }

                    return allOrders.map((order) => {
                      const itemsDisplay = Array.isArray(order.items)
                        ? (order.items as any[]).map((i) => i.name).join(", ")
                        : order.items

                      return (
                        <tr key={order.id} className="border-b border-border hover:bg-muted/50 transition">
                          <td className="py-3 px-4 font-medium">{order.id}</td>
                          <td className="py-3 px-4">{order.student || order.studentName || "—"}</td>
                          <td className="py-3 px-4 text-muted-foreground">{itemsDisplay}</td>
                          <td className="py-3 px-4 font-semibold">₹{order.total}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                                order.status === "Delivered"
                                  ? "bg-green-100 text-green-700"
                                  : order.status === "Ready"
                                    ? "bg-blue-100 text-blue-700"
                                    : "bg-yellow-100 text-yellow-700"
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <select
                              value={order.status}
                              onChange={(e) => handleStatusChange(order.id, e.target.value)}
                              className="rounded border border-input bg-background px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-ring"
                            >
                              <option>Pending</option>
                              <option>Preparing</option>
                              <option>Ready</option>
                              <option>Delivered</option>
                            </select>
                          </td>
                        </tr>
                      )
                    })
                  })()}
                </tbody>
              </table>
            </div>

            <div className="mt-6 text-center">
              <Link
                href="/admin/menu"
                className="inline-flex rounded-lg bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition"
              >
                Manage Menu Items
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer /> {/* added Footer component */}
    </>
  )
}

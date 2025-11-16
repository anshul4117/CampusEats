"use client"

import { useContext, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AuthContext } from "@/app/client-layout"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function Home() {
  const { user, role } = useContext(AuthContext)
  const router = useRouter()

  useEffect(() => {
    if (user) {
      if (role === "student") {
        router.push("/menu")
      } else if (role === "admin") {
        router.push("/admin/dashboard")
      }
    }
  }, [user, role, router])

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="flex flex-col items-center justify-center text-center gap-8 max-w-2xl mx-auto">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground">CampusEats</h1>
              <p className="text-lg md:text-xl text-primary font-semibold">Eats. Energize. Excel.</p>
              <p className="text-lg md:text-xl text-muted-foreground">
                Order delicious food from your college canteen. Browse menus, manage orders, and enjoy seamless payment.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link
                href="/auth/login"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-base font-semibold text-primary-foreground hover:opacity-90 transition"
              >
                Login
              </Link>
              <Link
                href="/auth/register"
                className="inline-flex items-center justify-center rounded-lg border-2 border-primary px-8 py-3 text-base font-semibold text-primary hover:bg-primary/10 transition"
              >
                Register
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full">
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold text-lg mb-2">Browse Menu</h3>
                <p className="text-sm text-muted-foreground">
                  Explore our wide variety of food items with detailed descriptions and prices.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold text-lg mb-2">Quick Orders</h3>
                <p className="text-sm text-muted-foreground">
                  Add items to cart and checkout quickly. Track your order status in real-time.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold text-lg mb-2">Easy Payment</h3>
                <p className="text-sm text-muted-foreground">
                  Secure payment processing with Razorpay. Multiple payment options available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

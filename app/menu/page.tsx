"use client"

import { useContext, useState, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer" // Added Footer import
import { AuthContext } from "@/app/client-layout"
import { useRouter } from 'next/navigation'
import { ShoppingCart, Plus } from 'lucide-react'

const CATEGORIES = ["All", "Snacks", "Meals", "Drinks", "Desserts"]

export default function MenuPage() {
  const { user, cart, setCart, menuItems } = useContext(AuthContext)
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState("All")

  // Avoid performing navigation during render which causes React setState-in-render
  // errors. Instead, navigate inside an effect when `user` is falsy.
  const [isRedirecting, setIsRedirecting] = useState(false)

  useEffect(() => {
    if (!user) {
      setIsRedirecting(true)
      router.push("/auth/login")
    }
  }, [user, router])

  const filteredItems =
    selectedCategory === "All" ? menuItems : menuItems.filter((item) => item.category === selectedCategory)

  const addToCart = (item: (typeof menuItems)[0]) => {
    const existingItem = cart.find((c) => c.id === item.id)
    if (existingItem) {
      setCart(cart.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c)))
    } else {
      setCart([...cart, { ...item, quantity: 1 }])
    }
  }

  if (isRedirecting) return null

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Our Menu</h1>
            <p className="text-muted-foreground">Browse our delicious selection of food items</p>
          </div>

          {/* Category Filter */}
          <div className="mb-8 flex overflow-x-auto gap-2 pb-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-muted"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-24">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition"
              >
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="h-full w-full object-cover hover:scale-105 transition"
                  />
                </div>
                <div className="p-4 space-y-4">
                  <div>
                    <h3 className="font-semibold text-foreground">{item.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">₹{item.price}</span>
                    <button
                      onClick={() => addToCart(item)}
                      className="rounded-lg bg-primary text-primary-foreground p-2 hover:opacity-90 transition"
                    >
                      <Plus className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Floating Cart Button */}
          {cart.length > 0 && (
            <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8">
              <button
                onClick={() => router.push("/cart")}
                className="rounded-full bg-primary text-primary-foreground p-4 shadow-lg hover:opacity-90 transition flex items-center gap-2"
              >
                <ShoppingCart className="h-6 w-6" />
                <span className="hidden sm:inline font-semibold">{cart.length}</span>
              </button>
            </div>
          )}
        </div>
      </main>
      {/* Added Footer component */}
      <Footer />
    </>
  )
}

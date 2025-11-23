"use client"

import type React from "react"
import { useState, createContext, useEffect } from "react"

export const AuthContext = createContext<{
  user: any
  setUser: (user: any) => void
  role: "student" | "admin" | null
  setRole: (role: "student" | "admin" | null) => void
  cart: any[]
  setCart: (cart: any[]) => void
  menuItems: any[]
  setMenuItems: (items: any[]) => void
  userOrders: any[]
  setUserOrders: (orders: any[]) => void
}>({
  user: null,
  setUser: () => {},
  role: null,
  setRole: () => {},
  cart: [],
  setCart: () => {},
  menuItems: [],
  setMenuItems: () => {},
  userOrders: [],
  setUserOrders: () => {},
})

const INITIAL_MENU_ITEMS = [
  {
    id: 1,
    name: "Margherita Pizza",
    description: "Fresh mozzarella, basil, and tomato sauce",
    price: 250,
    category: "Meals",
    image: "/margherita-pizza.png",
  },
  {
    id: 2,
    name: "Veggie Burger",
    description: "Crispy veggie patty with fresh vegetables",
    price: 150,
    category: "Meals",
    image: "/veggie-burger.png",
  },
  {
    id: 3,
    name: "Samosa Pair",
    description: "Crispy fried pastry with spiced potato filling",
    price: 40,
    category: "Snacks",
    image: "/crispy-golden-samosas.png",
  },
  {
    id: 4,
    name: "Fried Momos",
    description: "Golden fried dumplings with spicy sauce",
    price: 80,
    category: "Snacks",
    image: "/fried-momos.jpg",
  },
  {
    id: 5,
    name: "Mango Lassi",
    description: "Creamy yogurt drink with fresh mango",
    price: 60,
    category: "Drinks",
    image: "/mango-lassi.png",
  },
  {
    id: 6,
    name: "Fresh Orange Juice",
    description: "Freshly squeezed orange juice",
    price: 50,
    category: "Drinks",
    image: "/fresh-orange-juice.png",
  },
  {
    id: 7,
    name: "Chocolate Brownie",
    description: "Rich and fudgy chocolate brownie",
    price: 100,
    category: "Desserts",
    image: "/chocolate-brownie.png",
  },
  {
    id: 8,
    name: "Gulab Jamun",
    description: "Soft fried milk solids in sugar syrup",
    price: 80,
    category: "Desserts",
    image: "/gulab-jamun.png",
  },
]

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState<"student" | "admin" | null>(null)
  const [cart, setCart] = useState([])
  const [menuItems, setMenuItems] = useState(INITIAL_MENU_ITEMS)
  const [userOrders, setUserOrders] = useState(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem("campuseats_orders") : null
      return raw ? JSON.parse(raw) : []
    } catch (e) {
      return []
    }
  })

  // Persist orders to localStorage so admin and student see the same orders in the same browser
  useEffect(() => {
    try {
      localStorage.setItem("campuseats_orders", JSON.stringify(userOrders || []))
    } catch (e) {
      // ignore
    }
  }, [userOrders])

  return (
    <AuthContext.Provider value={{ user, setUser, role, setRole, cart, setCart, menuItems, setMenuItems, userOrders, setUserOrders }}>
      {children}
    </AuthContext.Provider>
  )
}

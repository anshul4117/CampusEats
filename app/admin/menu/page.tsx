"use client"

import type React from "react"
import { useContext, useState, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { AuthContext } from "@/app/client-layout"
import { useRouter } from 'next/navigation'
``
export default function AdminMenuPage() {
  const { user, role, menuItems, setMenuItems } = useContext(AuthContext)
  const router = useRouter()
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Snacks",
    image: "",
  })

  const [isRedirecting, setIsRedirecting] = useState(false)

  useEffect(() => {
    if (!user || role !== "admin") {
      setIsRedirecting(true)
      router.push("/auth/login")
    }
  }, [user, role, router])

  if (isRedirecting) return null

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setFormData({ ...formData, image: event.target?.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingId) {
      setMenuItems(
        menuItems.map((item) =>
          item.id === editingId
            ? {
                ...item,
                name: formData.name,
                description: formData.description,
                price: Number.parseInt(formData.price),
                category: formData.category,
                image: formData.image || item.image,
              }
            : item,
        ),
      )
    } else {
      setMenuItems([
        ...menuItems,
        {
          id: Math.max(...menuItems.map((i) => i.id), 0) + 1,
          name: formData.name,
          description: formData.description,
          price: Number.parseInt(formData.price),
          category: formData.category,
          image: formData.image || "/placeholder.svg",
        },
      ])
    }
    setFormData({ name: "", description: "", price: "", category: "Snacks", image: "" })
    setShowForm(false)
    setEditingId(null)
  }

  const handleEdit = (item: (typeof menuItems)[0]) => {
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      image: item.image,
    })
    setEditingId(item.id)
    setShowForm(true)
  }

  const handleDelete = (id: number) => {
    setMenuItems(menuItems.filter((item) => item.id !== id))
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Manage Menu</h1>
              <p className="text-muted-foreground">Add, edit, or remove menu items</p>
            </div>
            <button
              onClick={() => {
                setShowForm(!showForm)
                if (editingId) {
                  setEditingId(null)
                  setFormData({ name: "", description: "", price: "", category: "Snacks", image: "" })
                }
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition"
            >
              + Add Item
            </button>
          </div>

          {/* Add/Edit Form */}
          {showForm && (
            <div className="rounded-lg border border-border bg-card p-6 mb-8">
              <h2 className="text-xl font-bold text-foreground mb-6">{editingId ? "Edit Item" : "Add New Item"}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Item Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Pizza"
                      required
                      className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option>Snacks</option>
                      <option>Meals</option>
                      <option>Drinks</option>
                      <option>Desserts</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Item description"
                    required
                    rows={3}
                    className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Price (₹)</label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="250"
                      required
                      className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Item Image</label>
                    <div className="flex items-center gap-2">
                      <label className="flex-1 cursor-pointer">
                        <div className="w-full rounded-lg border border-dashed border-border bg-muted/50 px-4 py-2 text-sm hover:bg-muted transition flex items-center justify-center gap-2">
                          📤 <span>Choose Image</span>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>
                {formData.image && (
                  <div className="flex gap-4 items-center">
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-foreground mb-2">Image Preview</label>
                      <div className="w-24 h-24 rounded-lg overflow-hidden border border-border">
                        <img src={formData.image || "/placeholder.svg"} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  </div>
                )}
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="rounded-lg bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition"
                  >
                    {editingId ? "Update Item" : "Add Item"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setEditingId(null)
                      setFormData({ name: "", description: "", price: "", category: "Snacks", image: "" })
                    }}
                    className="rounded-lg border border-border px-6 py-2 text-sm font-semibold hover:bg-muted transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Menu Items Table */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-xl font-bold text-foreground mb-6">Current Menu Items</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold">Image</th>
                    <th className="text-left py-3 px-4 font-semibold">Name</th>
                    <th className="text-left py-3 px-4 font-semibold">Category</th>
                    <th className="text-left py-3 px-4 font-semibold">Description</th>
                    <th className="text-left py-3 px-4 font-semibold">Price</th>
                    <th className="text-left py-3 px-4 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {menuItems.map((item) => (
                    <tr key={item.id} className="border-b border-border hover:bg-muted/50 transition">
                      <td className="py-3 px-4">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="h-10 w-10 rounded object-cover"
                        />
                      </td>
                      <td className="py-3 px-4 font-medium">{item.name}</td>
                      <td className="py-3 px-4">
                        <span className="inline-block px-2 py-1 rounded-full text-xs bg-primary/10 text-primary font-semibold">
                          {item.category}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground text-xs">
                        {item.description.substring(0, 40)}...
                      </td>
                      <td className="py-3 px-4 font-semibold">₹{item.price}</td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(item)}
                            className="p-1 rounded-lg hover:bg-primary/10 text-primary transition text-lg"
                            title="Edit"
                          >
                            ✏️
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="p-1 rounded-lg hover:bg-destructive/10 text-destructive transition text-lg"
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

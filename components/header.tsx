"use client"

import { useContext } from "react"
import Link from "next/link"
import { AuthContext } from "@/app/client-layout"
import { useState } from "react"
import CampusEatsLogo from "./logo"
import { useDarkMode } from "@/hooks/use-dark-mode"

export default function Header() {
  const { user, role, setUser, setRole } = useContext(AuthContext)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { isDark, toggleDarkMode, isMounted } = useDarkMode()

  const handleLogout = () => {
    setUser(null)
    setRole(null)
    setMobileMenuOpen(false)
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-card shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <CampusEatsLogo />
          </Link>

          {user && (
            <nav className="hidden md:flex items-center gap-6">
              {role === "student" && (
                <>
                  <Link href="/menu" className="text-sm font-medium hover:text-primary transition">
                    Menu
                  </Link>
                  <Link href="/orders" className="text-sm font-medium hover:text-primary transition">
                    Orders
                  </Link>
                </>
              )}
              {role === "admin" && (
                <>
                  <Link href="/admin/dashboard" className="text-sm font-medium hover:text-primary transition">
                    Dashboard
                  </Link>
                  <Link href="/admin/menu" className="text-sm font-medium hover:text-primary transition">
                    Manage Menu
                  </Link>
                </>
              )}
              <Link href="/about" className="text-sm font-medium hover:text-primary transition">
                About
              </Link>
              <Link href="/contact" className="text-sm font-medium hover:text-primary transition">
                Contact
              </Link>
            </nav>
          )}

          {!user && (
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/about" className="text-sm font-medium hover:text-primary transition">
                About
              </Link>
              <Link href="/contact" className="text-sm font-medium hover:text-primary transition">
                Contact
              </Link>
            </nav>
          )}

          <div className="flex items-center gap-2 md:gap-4">
            {isMounted && (
              <button
                onClick={toggleDarkMode}
                className="inline-flex items-center justify-center rounded-lg p-2 hover:bg-secondary transition"
                aria-label="Toggle dark mode"
              >
                {isDark ? "☀️" : "🌙"}
              </button>
            )}

            {user ? (
              <div className="hidden md:flex items-center gap-4">
                <span className="text-sm text-muted-foreground">{user.email}</span>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground hover:opacity-90 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="hidden md:inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition"
              >
                Login
              </Link>
            )}

            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <span className="text-2xl">{mobileMenuOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="border-t border-border bg-card px-4 py-4 md:hidden">
            {user ? (
              <>
                {role === "student" && (
                  <>
                    <Link
                      href="/menu"
                      className="block py-2 text-sm font-medium hover:text-primary transition"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Menu
                    </Link>
                    <Link
                      href="/orders"
                      className="block py-2 text-sm font-medium hover:text-primary transition"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Orders
                    </Link>
                  </>
                )}
                {role === "admin" && (
                  <>
                    <Link
                      href="/admin/dashboard"
                      className="block py-2 text-sm font-medium hover:text-primary transition"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <Link
                      href="/admin/menu"
                      className="block py-2 text-sm font-medium hover:text-primary transition"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Manage Menu
                    </Link>
                  </>
                )}
                <Link
                  href="/about"
                  className="block py-2 text-sm font-medium hover:text-primary transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  className="block py-2 text-sm font-medium hover:text-primary transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </Link>
                <button
                  onClick={handleLogout}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground hover:opacity-90 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/about"
                  className="block py-2 text-sm font-medium hover:text-primary transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  className="block py-2 text-sm font-medium hover:text-primary transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </Link>
                <Link
                  href="/auth/login"
                  className="mt-4 block text-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </Link>
              </>
            )}
          </nav>
        )}
      </header>
    </>
  )
}

"use client"

import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function About() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <div className="container mx-auto px-4 py-20">
          {/* Hero Section */}
          <div className="max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">About College Canteen System</h1>
            <p className="text-lg text-muted-foreground">
              We're on a mission to revolutionize how college students access food. Quick, convenient, and delicious.
            </p>
          </div>

          {/* Story Section */}
          <div className="grid md:grid-cols-2 gap-12 mb-16 max-w-5xl mx-auto">
            <div className="rounded-lg border border-border bg-card p-8">
              <h2 className="text-2xl font-bold mb-4">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                College Canteen System was born from a simple observation: college students were spending too much time
                waiting for food or settling for unhealthy options. We saw an opportunity to make campus dining better.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                In 2023, our team of passionate developers and food enthusiasts came together to build a platform that
                connects students with the best food available on campus. Today, we serve thousands of students every
                day.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-8">
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To make quality food accessible and affordable for every college student. We believe that everyone
                deserves to eat well, regardless of how busy their schedule is.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Through technology and innovation, we're creating a seamless ordering experience that saves time and
                brings joy to everyday meals.
              </p>
            </div>
          </div>

          {/* Values Section */}
          <div className="max-w-5xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="rounded-lg border border-border bg-card p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">Speed</h3>
                <p className="text-sm text-muted-foreground">
                  Fast delivery and quick order processing. Your hunger shouldn't wait.
                </p>
              </div>

              <div className="rounded-lg border border-border bg-card p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                  <span className="text-2xl">🤝</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">Reliability</h3>
                <p className="text-sm text-muted-foreground">Consistent service you can count on, every single day.</p>
              </div>

              <div className="rounded-lg border border-border bg-card p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                  <span className="text-2xl">💚</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">Quality</h3>
                <p className="text-sm text-muted-foreground">
                  Fresh, delicious food prepared with care and attention to detail.
                </p>
              </div>
            </div>
          </div>

          {/* Team Section */}
          <div className="max-w-5xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Why Choose Us?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold text-lg mb-3">Easy to Use</h3>
                <p className="text-sm text-muted-foreground">
                  Intuitive interface designed for students. Browse, order, and pay in minutes.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold text-lg mb-3">Secure Payments</h3>
                <p className="text-sm text-muted-foreground">
                  Your payment information is encrypted and secure with industry-standard protocols.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold text-lg mb-3">Real-time Tracking</h3>
                <p className="text-sm text-muted-foreground">
                  Track your order from preparation to delivery in real-time.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold text-lg mb-3">24/7 Support</h3>
                <p className="text-sm text-muted-foreground">
                  Our support team is always available to help with any questions or issues.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="max-w-2xl mx-auto text-center bg-primary/10 rounded-lg border border-border p-12">
            <h2 className="text-2xl font-bold mb-4">Ready to Order?</h2>
            <p className="text-muted-foreground mb-6">
              Join thousands of satisfied students. Order your favorite meal today!
            </p>
            <Link
              href="/auth/login"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-base font-semibold text-primary-foreground hover:opacity-90 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

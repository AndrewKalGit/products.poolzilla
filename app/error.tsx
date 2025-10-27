"use client"

import { useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <>
      <Header />
      <main className="min-h-screen flex items-center justify-center bg-muted/30">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="mb-6">
            <div className="text-6xl font-bold text-primary mb-4">⚠️</div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Something went wrong</h1>
            <p className="text-foreground/70 mb-6">
              We encountered an unexpected error. Please try again or return to the home page.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => reset()}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

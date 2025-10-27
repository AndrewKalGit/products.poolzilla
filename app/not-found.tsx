import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export const metadata = {
  title: "Page Not Found | Poolzilla",
  description: "The page you're looking for doesn't exist. Return to Poolzilla to find your perfect pool.",
}

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-screen flex items-center justify-center bg-muted/30">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="mb-8">
            <h1 className="text-7xl font-bold text-primary mb-4">404</h1>
            <h2 className="text-3xl font-bold text-foreground mb-2">Page Not Found</h2>
            <p className="text-foreground/70 mb-8">
              The page you're looking for doesn't exist. Let's get you back on track.
            </p>
          </div>

          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition gap-2"
            >
              Back to Home
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/guides"
              className="inline-flex items-center justify-center w-full px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition"
            >
              Browse Guides
            </Link>
            <Link
              href="/quiz"
              className="inline-flex items-center justify-center w-full px-6 py-3 border-2 border-border text-foreground rounded-lg font-semibold hover:bg-muted transition"
            >
              Take the Quiz
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

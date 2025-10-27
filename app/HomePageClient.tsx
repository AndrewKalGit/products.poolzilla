"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import products from "@/data/products.json"
import { trackCTAClick, trackProductClick } from "@/lib/analytics"
import { generateCollectionSchema } from "@/lib/seo"

export function HomePageClient() {
  const featuredProducts = products.slice(0, 3)

  const collectionSchema = generateCollectionSchema(featuredProducts, "Featured Pool Kits")

  return (
    <>
      <Header />
      <main className="min-h-screen">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/5 to-primary/10 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                  Find Your Perfect Above-Ground Pool Kit
                </h1>
                <p className="text-lg text-foreground/80 mb-8">
                  Compare top-rated pool kits, get expert buying guides, and use our interactive quiz to find the ideal
                  pool for your yard and budget.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/quiz"
                    onClick={() => trackCTAClick("hero_quiz", "/quiz")}
                    className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:opacity-90 transition"
                  >
                    Take the Pool Finder Quiz
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                  <Link
                    href="/guides"
                    onClick={() => trackCTAClick("hero_guides", "/guides")}
                    className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary/5 transition"
                  >
                    Read Buyer Guides
                  </Link>
                </div>
              </div>
              <div className="relative h-96 bg-primary/10 rounded-2xl overflow-hidden flex items-center justify-center">
                <img
                  src="/above-ground-pool-backyard.jpg"
                  alt="Above-ground pool in backyard"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Quick Search Section 
        <section className="py-12 bg-white border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Quick Search</h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input
                type="text"
                placeholder="Search by pool size, brand, or feature..."
                className="flex-1 px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const query = (e.target as HTMLInputElement).value
                    window.location.href = `/search?q=${encodeURIComponent(query)}`
                  }
                }}
              />
              <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition">
                Search
              </button>
            </div>
          </div>
        </section> */}
        

        {/* Featured Products Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Popular Pool Kits</h2>
            <p className="text-foreground/70 mb-12">
              Explore our most popular above-ground pool kits, trusted by thousands of families.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredProducts.map((product: any) => (
                <div
                  key={product.id}
                  className="border border-border rounded-xl overflow-hidden hover:shadow-lg transition"
                >
                  <div className="h-48 bg-muted overflow-hidden">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-primary font-semibold mb-2">{product.brand}</p>
                    <h3 className="text-xl font-bold text-foreground mb-2">{product.title}</h3>
                    <p className="text-foreground/70 text-sm mb-4">{product.bestFor}</p>
                    <div className="space-y-2 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground/60">Size:</span>
                        <span className="font-semibold text-foreground">{product.diameter}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground/60">Depth:</span>
                        <span className="font-semibold text-foreground">{product.depth}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground/60">Price:</span>
                        <span className="font-semibold text-primary">{product.priceRange}</span>
                      </div>
                    </div>
                    <a
                      href={product.shopifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackProductClick(product.id, product.title)}
                      className="block w-full text-center px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
                    >
                      View on Poolzilla
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Compare Popular Kits</h2>
            <p className="text-foreground/70 mb-12">See how our top-rated pools stack up against each other.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link
                href="/compare/easten-vs-atlantis"
                className="p-6 bg-white border border-border rounded-xl hover:shadow-lg transition"
              >
                <h3 className="text-lg font-bold text-foreground mb-2">Easten Pro vs Atlantis Deluxe</h3>
                <p className="text-foreground/70 text-sm mb-4">
                  Compare the popular Easten Pro 18ft and Atlantis Deluxe 24ft models.
                </p>
                <div className="flex items-center text-primary font-semibold">
                  View Comparison <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </Link>
              <Link
                href="/compare/atlantis-vs-sun-valley"
                className="p-6 bg-white border border-border rounded-xl hover:shadow-lg transition"
              >
                <h3 className="text-lg font-bold text-foreground mb-2">Atlantis Deluxe vs Sun Valley</h3>
                <p className="text-foreground/70 text-sm mb-4">
                  Compare the premium Atlantis Deluxe with the budget-friendly Sun Valley option.
                </p>
                <div className="flex items-center text-primary font-semibold">
                  View Comparison <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Digital Product Guide</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Expert Guides",
                  description: "Learn from detailed buyer guides covering everything from installation to maintenance.",
                },
                {
                  title: "Easy Comparisons",
                  description: "Side-by-side comparisons help you find the perfect pool for your needs and budget.",
                },
                {
                  title: "Interactive Quiz",
                  description:
                    "Our pool finder quiz recommends the best kits based on your yard, budget, and experience.",
                },
              ].map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="flex justify-center mb-4">
                    <CheckCircle2 className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-foreground/70">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Find Your Perfect Pool?</h2>
            <p className="text-lg mb-8 opacity-90">
              Start with our interactive quiz or explore our comprehensive buyer guides.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quiz"
                onClick={() => trackCTAClick("footer_cta_quiz", "/quiz")}
                className="inline-flex items-center justify-center px-6 py-3 bg-primary-foreground text-primary rounded-full font-semibold hover:opacity-90 transition"
              >
                Take the Quiz
              </Link>
              <a
                href="https://poolzilla.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCTAClick("footer_cta_shop", "https://poolzilla.com")}
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary-foreground text-primary-foreground rounded-full font-semibold hover:bg-primary-foreground/10 transition"
              >
                Shop Now
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

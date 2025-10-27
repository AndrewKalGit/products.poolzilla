"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowRight, Loader2 } from "lucide-react"
import { generateComparisonSchema } from "@/lib/seo"

interface Product {
  id: string
  title: string
  brand: string
  depth: string
  diameter: string
  capacity: string
  saltFriendly: boolean
  priceRange: string
  price: number
  image: string
  shopifyUrl: string
  features: string[]
  bestFor: string
}

const comparisons: Record<string, [string, string]> = {
  "easten-vs-atlantis": ["easten-pro-18", "atlantis-deluxe-24"],
  "atlantis-vs-sun-valley": ["atlantis-deluxe-24", "sun-valley-20"],
  "easten-vs-sun-valley": ["easten-pro-18", "sun-valley-20"],
}

export default function ComparePage({ params }: { params: { comparison: string } }) {
  const [product1, setProduct1] = useState<Product | null>(null)
  const [product2, setProduct2] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productIds = comparisons[params.comparison]
        if (!productIds) {
          setError("Comparison not found")
          setLoading(false)
          return
        }

        const response = await fetch("/api/products")
        const data = await response.json()
        const allProducts = data.products

        const [id1, id2] = productIds
        const p1 = allProducts.find((p: Product) => p.id === id1)
        const p2 = allProducts.find((p: Product) => p.id === id2)

        if (!p1 || !p2) {
          setError("Products not found")
        } else {
          setProduct1(p1)
          setProduct2(p2)
        }
      } catch (err) {
        console.error("Error fetching products:", err)
        setError("Failed to load products")
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [params.comparison])

  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </main>
        <Footer />
      </>
    )
  }

  if (error || !product1 || !product2) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">{error || "Comparison not found"}</h1>
            <Link href="/" className="text-primary hover:underline">
              Back to home
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const comparisonSchema = generateComparisonSchema(product1, product2)

  const specs = [
    { label: "Brand", key: "brand" },
    { label: "Size", key: "diameter" },
    { label: "Depth", key: "depth" },
    { label: "Capacity", key: "capacity" },
    { label: "Price Range", key: "priceRange" },
    { label: "Salt-Friendly", key: "saltFriendly", format: (v: any) => (v ? "Yes" : "No") },
  ]

  return (
    <>
      <Header />
      <main className="min-h-screen bg-muted/30">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(comparisonSchema) }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
         {/* Other Comparisons */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-10">
            <h3 className="text-2xl font-bold text-foreground mb-6">Other Comparisons</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(comparisons).map(([slug, _]) => {
                if (slug === params.comparison) return null
                return (
                  <Link
                    key={slug}
                    href={`/compare/${slug}`}
                    className="p-4 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition"
                  >
                    <span className="font-semibold text-foreground">{slug.replace(/-/g, " ").toUpperCase()}</span>
                  </Link>
                )
              })}
            </div>
          </div>
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              {product1.title} vs {product2.title}
            </h1>
            <p className="text-lg text-foreground/70">
              Compare specs, features, and pricing to find the best pool for your needs.
            </p>
          </div>

          {/* Comparison Table */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-12">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-6 py-4 text-left font-semibold text-foreground bg-muted/50">Specification</th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground bg-primary/5">
                      <div className="flex items-center gap-2">
                        <img
                          src={product1.image || "/placeholder.svg"}
                          alt={product1.title}
                          className="w-8 h-8 rounded"
                        />
                        {product1.brand}
                      </div>
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground bg-primary/5">
                      <div className="flex items-center gap-2">
                        <img
                          src={product2.image || "/placeholder.svg"}
                          alt={product2.title}
                          className="w-8 h-8 rounded"
                        />
                        {product2.brand}
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {specs.map((spec, idx) => (
                    <tr key={idx} className="border-b border-border hover:bg-muted/30 transition">
                      <td className="px-6 py-4 font-semibold text-foreground">{spec.label}</td>
                      <td className="px-6 py-4 text-foreground/80">
                        {spec.format ? spec.format((product1 as any)[spec.key]) : (product1 as any)[spec.key]}
                      </td>
                      <td className="px-6 py-4 text-foreground/80">
                        {spec.format ? spec.format((product2 as any)[spec.key]) : (product2 as any)[spec.key]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Features Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-foreground mb-6">{product1.title}</h3>
              <div className="space-y-3 mb-8">
                {product1.features.map((feature: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">✓</span>
                    <span className="text-foreground/80">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mb-6 p-4 bg-primary/5 rounded-lg">
                <p className="text-sm text-foreground/60 mb-1">Best For:</p>
                <p className="font-semibold text-foreground">{product1.bestFor}</p>
              </div>
              <a
                href={product1.shopifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-foreground mb-6">{product2.title}</h3>
              <div className="space-y-3 mb-8">
                {product2.features.map((feature: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">✓</span>
                    <span className="text-foreground/80">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mb-6 p-4 bg-primary/5 rounded-lg">
                <p className="text-sm text-foreground/60 mb-1">Best For:</p>
                <p className="font-semibold text-foreground">{product2.bestFor}</p>
              </div>
              <a
                href={product2.shopifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

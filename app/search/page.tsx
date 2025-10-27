"use client"

import { useEffect, useState, useCallback } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowRight, Loader2, Search } from "lucide-react"

interface SearchResult {
  id: string
  type: "product" | "guide"
  title: string
  description: string
  url: string
  category?: string
  price?: string
}

export default function SearchPage() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({
    type: "all",
    priceRange: "all",
  })

  const performSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([])
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`)
      const data = await response.json()
      setResults(data.results || [])
    } catch (error) {
      console.error("Search error:", error)
      setResults([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      performSearch(query)
    }, 300)

    return () => clearTimeout(timer)
  }, [query, performSearch])

  const filteredResults = results.filter((result) => {
    if (filters.type !== "all" && result.type !== filters.type) return false
    if (filters.priceRange !== "all" && result.type === "product") {
      const price = Number.parseInt(result.price?.replace(/[^0-9]/g, "") || "0")
      if (filters.priceRange === "under1500" && price >= 1500) return false
      if (filters.priceRange === "1500to2500" && (price < 1500 || price > 2500)) return false
      if (filters.priceRange === "over2500" && price <= 2500) return false
    }
    return true
  })

  return (
    <>
      <Header />
      <main className="min-h-screen bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Search Header with Input */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-6">Search Pool Kits & Guides</h1>

            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-foreground/50" />
              <input
                type="text"
                placeholder="Search for pool kits, guides, features..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white text-foreground placeholder:text-foreground/50"
              />
            </div>

            {query && (
              <p className="text-lg text-foreground/70 mt-4">
                {loading
                  ? "Searching..."
                  : `Found ${filteredResults.length} result${filteredResults.length !== 1 ? "s" : ""}`}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-20">
                <h3 className="font-bold text-foreground mb-4">Filters</h3>

                <div className="mb-6">
                  <label className="text-sm font-semibold text-foreground/70 mb-3 block">Type</label>
                  <div className="space-y-2">
                    {[
                      { value: "all", label: "All" },
                      { value: "product", label: "Products" },
                      { value: "guide", label: "Guides" },
                    ].map((option) => (
                      <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="type"
                          value={option.value}
                          checked={filters.type === option.value}
                          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                          className="w-4 h-4"
                        />
                        <span className="text-sm text-foreground">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-foreground/70 mb-3 block">Price Range</label>
                  <div className="space-y-2">
                    {[
                      { value: "all", label: "All Prices" },
                      { value: "under1500", label: "Under $1,500" },
                      { value: "1500to2500", label: "$1,500 - $2,500" },
                      { value: "over2500", label: "Over $2,500" },
                    ].map((option) => (
                      <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="price"
                          value={option.value}
                          checked={filters.priceRange === option.value}
                          onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                          className="w-4 h-4"
                        />
                        <span className="text-sm text-foreground">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="lg:col-span-3">
              {loading && query ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 text-primary animate-spin" />
                </div>
              ) : filteredResults.length > 0 ? (
                <div className="space-y-6">
                  {filteredResults.map((result) => (
                    <Link
                      key={`${result.type}-${result.id}`}
                      href={result.url}
                      className="block bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition border border-border"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-2">
                            {result.type === "product" ? "Product" : "Guide"}
                          </span>
                          <h3 className="text-xl font-bold text-foreground hover:text-primary transition">
                            {result.title}
                          </h3>
                        </div>
                        {result.price && <span className="text-lg font-bold text-primary">{result.price}</span>}
                      </div>
                      <p className="text-foreground/70 mb-4">{result.description}</p>
                      <div className="flex items-center text-primary font-semibold text-sm">
                        {result.type === "product" ? "View Product" : "Read Guide"}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </div>
                    </Link>
                  ))}
                </div>
              ) : query ? (
                <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                  <h3 className="text-2xl font-bold text-foreground mb-2">No results found</h3>
                  <p className="text-foreground/70 mb-6">
                    Try adjusting your search terms or browse our guides and products.
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Link
                      href="/guides"
                      className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
                    >
                      Browse Guides
                    </Link>
                    <Link
                      href="/"
                      className="px-6 py-2 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition"
                    >
                      Back Home
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                  <Search className="w-16 h-16 text-foreground/20 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-foreground mb-2">Start Searching</h3>
                  <p className="text-foreground/70">Enter a search term above to find pool kits and guides.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

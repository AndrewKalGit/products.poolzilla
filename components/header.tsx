"use client"

import Link from "next/link"
import { Search, ArrowRight, Loader2 } from "lucide-react"
import { useState, useCallback, useEffect } from "react"

interface SearchResult {
  id: string
  type: "product" | "guide"
  title: string
  description: string
  url: string
  price?: string
}

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)

  const performSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([])
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`)
      const data = await response.json()
      setResults((data.results || []).slice(0, 5)) // Show top 5 results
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

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <span className="font-bold text-lg text-foreground hidden sm:inline">Poolzilla</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/quiz" className="text-sm font-medium text-foreground hover:text-primary transition">
              Find Your Pool
            </Link>
            <Link href="/guides" className="text-sm font-medium text-foreground hover:text-primary transition">
              Guides
            </Link>
            <Link href="/compare/easten-vs-atlantis" className="text-sm font-medium text-foreground hover:text-primary transition">
              Compare
            </Link>
          </nav>

          {/* Search & CTA */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 hover:bg-muted rounded-lg transition"
                aria-label="Search"
              >
                <Search className="w-5 h-5 text-foreground" />
              </button>

              {searchOpen && (
                <div className="absolute right-0 top-full mt-2 w-96 bg-white rounded-lg shadow-xl border border-border z-50">
                  <div className="p-3 border-b border-border">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-foreground/50" />
                      <input
                        type="text"
                        placeholder="Search guides, products, and more..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                        autoFocus
                      />
                    </div>
                  </div>

                  {/* Results Dropdown */}
                  <div className="max-h-96 overflow-y-auto">
                    {loading && query ? (
                      <div className="flex items-center justify-center py-8">
                        <Loader2 className="w-5 h-5 text-primary animate-spin" />
                      </div>
                    ) : results.length > 0 ? (
                      <div className="divide-y divide-border">
                        {results.map((result) => (
                          <Link
                            key={`${result.type}-${result.id}`}
                            href={result.url}
                            onClick={() => {
                              setSearchOpen(false)
                              setQuery("")
                            }}
                            className="block p-3 hover:bg-muted transition"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1 min-w-0">
                                <span className="inline-block px-2 py-0.5 bg-primary/10 text-primary text-xs font-semibold rounded mb-1">
                                  {result.type === "product" ? "Product" : "Guide"}
                                </span>
                                <h4 className="font-semibold text-foreground text-sm truncate hover:text-primary">
                                  {result.title}
                                </h4>
                                <p className="text-xs text-foreground/60 line-clamp-1">{result.description}</p>
                              </div>
                              {result.price && (
                                <span className="text-sm font-bold text-primary whitespace-nowrap">{result.price}</span>
                              )}
                            </div>
                          </Link>
                        ))}
                        <Link
                          href={`/search?q=${encodeURIComponent(query)}`}
                          onClick={() => {
                            setSearchOpen(false)
                            setQuery("")
                          }}
                          className="block p-3 text-center text-primary font-semibold text-sm hover:bg-muted transition border-t border-border"
                        >
                          View all results <ArrowRight className="inline w-4 h-4 ml-1" />
                        </Link>
                      </div>
                    ) : query ? (
                      <div className="p-6 text-center">
                        <p className="text-sm text-foreground/60">No results found for "{query}"</p>
                      </div>
                    ) : (
                      <div className="p-6 text-center">
                        <p className="text-sm text-foreground/60">Start typing to search...</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <a
              href="https://poolzilla.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-block px-4 py-2 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition text-sm"
            >
              Shop on Poolzilla
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

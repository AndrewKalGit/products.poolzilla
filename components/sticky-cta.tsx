"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"

export function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-4 right-4 z-40 bg-primary text-primary-foreground rounded-lg shadow-lg p-4 flex items-center gap-4 max-w-sm">
      <div className="flex-1">
        <p className="font-semibold text-sm">Ready to shop?</p>
        <p className="text-xs opacity-90">Visit Poolzilla for the best selection</p>
      </div>
      <a
        href="https://poolzilla.com"
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 bg-primary-foreground text-primary rounded font-semibold text-sm hover:opacity-90 transition whitespace-nowrap"
      >
        Shop Now
      </a>
      <button
        onClick={() => setIsVisible(false)}
        className="p-1 hover:bg-primary-foreground/20 rounded transition"
        aria-label="Close"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}

import type React from "react"

export interface Guide {
  slug: string
  title: string
  description: string
  category: string
  image: string
  publishedAt: string
  readTime: number
  keywords: string[]
  content: React.ReactNode
  faqs?: Array<{ question: string; answer: string }>
}

export async function getAllGuides(): Promise<Omit<Guide, "content">[]> {
  return [
    {
      slug: "above-ground-pool-buyers-guide",
      title: "Complete Above-Ground Pool Buyer's Guide",
      description:
        "Everything you need to know before buying an above-ground pool kit, from sizing to features to installation.",
      category: "Buying Guide",
      image: "/above-ground-pool-guide.jpg",
      publishedAt: "2025-01-15",
      readTime: 12,
      keywords: ["above ground pool", "buyer guide", "pool kits", "how to choose"],
    },
    {
      slug: "installation-for-beginners",
      title: "Above-Ground Pool Installation for Beginners",
      description:
        "Step-by-step guide to installing your above-ground pool kit, including site preparation and setup tips.",
      category: "Installation",
      image: "/pool-installation.jpg",
      publishedAt: "2025-01-10",
      readTime: 10,
      keywords: ["pool installation", "setup", "beginners", "how to install"],
    },
    {
      slug: "best-pools-small-yards",
      title: "Best Above-Ground Pools for Small Yards",
      description:
        "Discover the perfect pool kits for compact spaces, including sizing recommendations and space-saving tips.",
      category: "Sizing Guide",
      image: "/small-yard-pool.jpg",
      publishedAt: "2025-01-05",
      readTime: 8,
      keywords: ["small yard", "compact pool", "space-saving", "pool sizing"],
    },
  ]
}

export async function getGuideBySlug(slug: string): Promise<Guide | null> {
  const guides = await getAllGuides()
  const guideMetadata = guides.find((g) => g.slug === slug)

  if (!guideMetadata) return null

  // In a real app, you'd load MDX content here
  // For now, we'll return sample content
  const content = (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-bold text-foreground mb-4">Introduction</h2>
        <p className="text-foreground/80 leading-relaxed">
          Choosing the right above-ground pool kit can be overwhelming with so many options available. This
          comprehensive guide will walk you through everything you need to consider to make the best decision for your
          family and yard.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-foreground mb-4">Key Considerations</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">1. Yard Size and Space</h3>
            <p className="text-foreground/80">
              Measure your available space carefully. Consider not just the pool footprint, but also space for
              circulation, maintenance, and safety clearances.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">2. Budget</h3>
            <p className="text-foreground/80">
              Above-ground pools range from $1,000 to $3,000+. Factor in installation, maintenance, and accessories.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">3. Experience Level</h3>
            <p className="text-foreground/80">
              First-time pool owners should consider kits with simpler setup and maintenance requirements.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-foreground mb-4">Popular Pool Sizes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { size: "18ft Round", capacity: "5,000 gal", best: "Small yards" },
            { size: "20ft Round", capacity: "6,000 gal", best: "Medium yards" },
            { size: "24ft Oval", capacity: "8,500 gal", best: "Large yards" },
          ].map((item, idx) => (
            <div key={idx} className="border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">{item.size}</h4>
              <p className="text-sm text-foreground/70 mb-1">Capacity: {item.capacity}</p>
              <p className="text-sm text-primary font-semibold">Best for: {item.best}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-foreground mb-4">Maintenance Tips</h2>
        <ul className="space-y-2">
          {[
            "Test water chemistry 2-3 times per week",
            "Clean the filter regularly",
            "Use a pool cover when not in use",
            "Maintain proper water level",
            "Brush walls and floor weekly",
          ].map((tip, idx) => (
            <li key={idx} className="flex items-start gap-3 text-foreground/80">
              <span className="text-primary font-bold mt-1">✓</span>
              {tip}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )

  const faqs = [
    {
      question: "How long does it take to install an above-ground pool?",
      answer:
        "Most above-ground pools take 2-4 hours to install, depending on size and complexity. Larger pools may take longer.",
    },
    {
      question: "Do I need a permit for an above-ground pool?",
      answer:
        "Permit requirements vary by location. Check with your local building department before installation. Some areas require permits for pools over a certain size.",
    },
    {
      question: "What's the best time of year to install a pool?",
      answer:
        "Spring and early summer are ideal for pool installation, as you'll have the full season to enjoy it. However, pools can be installed year-round.",
    },
  ]

  return {
    ...guideMetadata,
    content,
    faqs,
  }
}

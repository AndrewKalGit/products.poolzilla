import { type NextRequest, NextResponse } from "next/server"
import products from "@/data/products.json"
import { getAllGuides } from "@/lib/guides"

function fuzzyMatch(query: string, text: string): number {
  const q = query.toLowerCase()
  const t = text.toLowerCase()

  if (t.includes(q)) return 100
  if (t.startsWith(q)) return 90

  let score = 0
  let queryIdx = 0
  for (let i = 0; i < t.length && queryIdx < q.length; i++) {
    if (t[i] === q[queryIdx]) {
      score += 10
      queryIdx++
    }
  }

  return queryIdx === q.length ? score : 0
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get("q") || ""

  if (!query.trim()) {
    return NextResponse.json({ results: [] })
  }

  const results: any[] = []

  // Search products
  products.forEach((product: any) => {
    const titleScore = fuzzyMatch(query, product.title)
    const brandScore = fuzzyMatch(query, product.brand)
    const descScore = fuzzyMatch(query, product.bestFor)
    const maxScore = Math.max(titleScore, brandScore, descScore)

    if (maxScore > 0) {
      results.push({
        id: product.id,
        type: "product",
        title: product.title,
        description: product.bestFor,
        url: product.shopifyUrl,
        category: product.brand,
        price: product.priceRange,
        score: maxScore,
      })
    }
  })

  // Search guides
  const guides = await getAllGuides()
  guides.forEach((guide) => {
    const titleScore = fuzzyMatch(query, guide.title)
    const descScore = fuzzyMatch(query, guide.description)
    const maxScore = Math.max(titleScore, descScore)

    if (maxScore > 0) {
      results.push({
        id: guide.slug,
        type: "guide",
        title: guide.title,
        description: guide.description,
        url: `/guides/${guide.slug}`,
        category: guide.category,
        score: maxScore,
      })
    }
  })

  // Sort by score and return top 20
  results.sort((a, b) => b.score - a.score)
  const finalResults = results.slice(0, 20).map(({ score, ...rest }) => rest)

  return NextResponse.json({ results: finalResults })
}

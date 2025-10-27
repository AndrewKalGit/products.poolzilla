import { HomePageClient } from "./HomePageClient"

export const metadata = {
  title: "Above Ground Pool Kits | Find Your Perfect Pool | Poolzilla",
  description:
    "Discover the best above-ground pool kits with our interactive guides, side-by-side comparisons, and pool finder quiz. Expert advice for NJ delivery and nationwide shipping.",
  keywords: ["above ground pool kits", "pool kits NJ", "above ground pools", "pool finder"],
  openGraph: {
    title: "Above Ground Pool Kits | Poolzilla",
    description: "Find the best-awaćove-ground pool kits with our interactive guides and comparisons.",
    url: "https://products.poolzilla.com",
  },
}

export default function Home() {
  return <HomePageClient />
}

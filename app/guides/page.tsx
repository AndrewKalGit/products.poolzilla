import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getAllGuides } from "@/lib/guides"

export const metadata = {
  title: "Above Ground Pool Buyer Guides | Poolzilla",
  description:
    "Expert guides on choosing, installing, and maintaining above-ground pools. Learn about pool sizes, features, and best practices.",
}

export default async function GuidesPage() {
  const guides = await getAllGuides()

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Buyer Guides & Resources</h1>
            <p className="text-lg text-foreground/70">
              Learn everything you need to know about choosing, installing, and maintaining your above-ground pool.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group border border-border rounded-xl overflow-hidden hover:shadow-lg transition"
              >
                <div className="h-48 bg-muted overflow-hidden">
                  <img
                    src={guide.image || "/placeholder.svg"}
                    alt={guide.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm text-primary font-semibold mb-2">{guide.category}</p>
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition">
                    {guide.title}
                  </h3>
                  <p className="text-foreground/70 text-sm mb-4 line-clamp-2">{guide.description}</p>
                  <div className="flex items-center text-primary font-semibold text-sm">
                    Read Guide <ArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

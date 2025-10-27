import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { getGuideBySlug, getAllGuides } from "@/lib/guides"
import { generateArticleSchema } from "@/lib/seo"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export async function generateStaticParams() {
  const guides = await getAllGuides()
  return guides.map((guide) => ({
    slug: guide.slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const guide = await getGuideBySlug(params.slug)
  if (!guide) return {}

  return {
    title: `${guide.title} | Poolzilla`,
    description: guide.description,
    keywords: guide.keywords,
    openGraph: {
      title: guide.title,
      description: guide.description,
      image: guide.image,
    },
  }
}

export default async function GuidePage({ params }: { params: { slug: string } }) {
  const guide = await getGuideBySlug(params.slug)

  if (!guide) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Guide not found</h1>
            <Link href="/guides" className="text-primary hover:underline">
              Back to guides
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const schema = generateArticleSchema({
    title: guide.title,
    description: guide.description,
    image: guide.image,
    publishedAt: guide.publishedAt,
  })

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

        {/* Hero */}
        <div className="bg-primary/5 py-12">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/guides" className="inline-flex items-center gap-2 text-primary hover:underline mb-4">
              <ArrowLeft className="w-4 h-4" />
              Back to Guides
            </Link>
            <h1 className="text-4xl font-bold text-foreground mb-4">{guide.title}</h1>
            <p className="text-lg text-foreground/70">{guide.description}</p>
            <div className="flex items-center gap-4 mt-6 text-sm text-foreground/60">
              <span>{guide.category}</span>
              <span>•</span>
              <span>{new Date(guide.publishedAt).toLocaleDateString()}</span>
              <span>•</span>
              <span>{guide.readTime} min read</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="prose prose-lg max-w-none">{guide.content}</div>

          {/* FAQ Section */}
          {guide.faqs && guide.faqs.length > 0 && (
            <div className="mt-16 pt-12 border-t border-border">
              <h2 className="text-2xl font-bold text-foreground mb-8">Frequently Asked Questions</h2>
              <div className="space-y-6">
                {guide.faqs.map((faq: any, idx: number) => (
                  <div key={idx} className="border border-border rounded-lg p-6">
                    <h3 className="font-bold text-foreground mb-2">{faq.question}</h3>
                    <p className="text-foreground/70">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="mt-16 p-8 bg-primary/5 rounded-xl text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">Ready to find your pool?</h3>
            <p className="text-foreground/70 mb-6">Use our interactive quiz to get personalized recommendations.</p>
            <Link
              href="/quiz"
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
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

import type { ReactNode } from "react"

interface SEOProps {
  title: string
  description: string
  canonical?: string
  ogImage?: string
  keywords?: string[]
  schemaJSONLD?: Record<string, any>
  children?: ReactNode
}

export function SEOHead({ title, description, canonical, ogImage, keywords, schemaJSONLD }: SEOProps) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords.join(", ")} />}
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {ogImage && <meta property="og:image" content={ogImage} />}
      <meta property="og:type" content="website" />

      {/* JSON-LD Schema */}
      {schemaJSONLD && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJSONLD) }} />
      )}
    </>
  )
}

export function generateProductSchema(product: any) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: product.image,
    description: product.features.join(", "),
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    offers: {
      "@type": "Offer",
      url: product.shopifyUrl,
      priceCurrency: "USD",
      price: product.price.toString(),
      availability: "https://schema.org/InStock",
    },
  }
}

export function generateArticleSchema(article: any) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: article.image,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: "Poolzilla",
    },
  }
}

export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function generateComparisonSchema(product1: any, product2: any) {
  return {
    "@context": "https://schema.org",
    "@type": "ComparisonChart",
    name: `${product1.title} vs ${product2.title}`,
    itemReviewed: [
      {
        "@type": "Product",
        name: product1.title,
        brand: product1.brand,
        price: product1.price,
      },
      {
        "@type": "Product",
        name: product2.title,
        brand: product2.brand,
        price: product2.price,
      },
    ],
  }
}

export function generateCollectionSchema(products: any[], collectionName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: collectionName,
    hasPart: products.map((product) => ({
      "@type": "Product",
      name: product.title,
      brand: product.brand,
      price: product.price,
      url: product.shopifyUrl,
    })),
  }
}

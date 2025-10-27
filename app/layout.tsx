import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Above Ground Pool Kits | Find Your Perfect Pool | Poolzilla",
  description:
    "Find the best above-ground pool kits with our interactive guides, side-by-side comparisons, and pool finder quiz. Expert advice for NJ delivery and nationwide shipping.",
  keywords: [
    "above ground pool kits",
    "pool kits NJ",
    "above ground pools",
    "pool finder",
    "pool comparison",
    "pool installation",
  ],
  generator: "v0.app",
  metadataBase: new URL("https://products.poolzilla.com"),
  openGraph: {
    title: "Above Ground Pool Kits | Poolzilla",
    description: "Find the best above-ground pool kits with our interactive guides, comparisons, and pool finder quiz.",
    url: "https://products.poolzilla.com",
    siteName: "Poolzilla Products",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Above Ground Pool Kits | Poolzilla",
    description: "Find the best above-ground pool kits with our interactive guides and comparisons.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://products.poolzilla.com",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Poolzilla",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID

  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="YOUR_VERIFICATION_CODE_HERE" />
        <link rel="canonical" href="https://products.poolzilla.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#3b82f6" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Poolzilla",
              url: "https://poolzilla.com",
              logo: "https://poolzilla.com/logo.png",
              sameAs: ["https://www.facebook.com/poolzilla", "https://www.instagram.com/poolzilla"],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "Customer Service",
                url: "https://poolzilla.com/contact",
              },
            }),
          }}
        />

        {/* Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Poolzilla Products",
              url: "https://products.poolzilla.com",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://products.poolzilla.com/search?q={search_term_string}",
                },
                query_input: "required name=search_term_string",
              },
            }),
          }}
        />

        {/* GA4 */}
        {ga4Id && (
          <>
            <Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} />
            <Script
              id="ga4-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${ga4Id}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

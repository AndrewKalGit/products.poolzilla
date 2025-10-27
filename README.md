# Poolzilla Products - Above Ground Pool Finder

A modern, SEO-optimized microsite for discovering and comparing above-ground pool kits. Built with Next.js 16, featuring an interactive pool finder quiz, comprehensive buyer guides, and detailed product comparisons.

## Features

- **Interactive Pool Finder Quiz** - Personalized recommendations based on yard size, budget, experience level, and preferences
- **Product Comparisons** - Side-by-side comparison of pool kits with detailed specifications
- **Buyer Guides** - Comprehensive MDX-based guides covering pool selection, installation, and maintenance
- **Site Search** - Full-text search across products and guides with filtering
- **SEO Optimized** - Structured data markup, meta tags, sitemap, and robots.txt
- **Analytics** - GA4 integration with event tracking for user behavior insights
- **Responsive Design** - Mobile-first design with Tailwind CSS
- **Performance** - Optimized images, caching strategies, and compression

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Analytics**: Google Analytics 4
- **Deployment**: Vercel

## Project Structure

\`\`\`
├── app/
│   ├── layout.tsx              # Root layout with metadata and scripts
│   ├── page.tsx                # Homepage
│   ├── error.tsx               # Error boundary
│   ├── not-found.tsx           # 404 page
│   ├── quiz/page.tsx           # Pool finder quiz
│   ├── guides/
│   │   ├── page.tsx            # Guides listing
│   │   └── [slug]/page.tsx     # Individual guide
│   ├── compare/[comparison]/   # Product comparisons
│   ├── search/page.tsx         # Search results
│   ├── api/search/route.ts     # Search API
│   ├── robots.ts               # robots.txt
│   └── sitemap.ts              # sitemap.xml
├── components/
│   ├── header.tsx              # Navigation header
│   ├── footer.tsx              # Footer
│   └── ui/                     # shadcn/ui components
├── lib/
│   ├── seo.tsx                 # SEO utilities and schema generators
│   ├── analytics.ts            # Analytics event tracking
│   ├── guides.tsx              # Guide data fetching
│   └── utils.ts                # Utility functions
├── data/
│   └── products.json           # Product data
├── public/
│   └── manifest.json           # PWA manifest
└── styles/
    └── globals.css             # Global styles and design tokens
\`\`\`

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Set up environment variables:
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`

4. Add your GA4 ID to `.env.local`:
   \`\`\`
   NEXT_PUBLIC_GA4_ID=your_ga4_id
   \`\`\`

### Development

Run the development server:

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building

Build for production:

\`\`\`bash
npm run build
npm start
\`\`\`

## Deployment

### Deploy to Vercel

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Add environment variables in Vercel dashboard
5. Deploy with a single click

### Environment Variables

Required environment variables:

- `NEXT_PUBLIC_GA4_ID` - Google Analytics 4 measurement ID

## SEO & Performance

- **Structured Data**: Product, Article, FAQ, Breadcrumb, and Collection schemas
- **Meta Tags**: Comprehensive Open Graph and Twitter Card support
- **Sitemap**: Auto-generated sitemap with all pages
- **Robots.txt**: Configured for search engine crawling
- **Performance**: Image optimization, compression, and caching headers
- **Security**: Security headers (X-Frame-Options, X-Content-Type-Options, etc.)

## Analytics Events

Tracked events for user behavior analysis:

- `quiz_completed` - When user completes the pool finder quiz
- `product_click` - When user clicks on a product
- `guide_view` - When user views a guide
- `search` - When user performs a search
- `comparison_viewed` - When user views a product comparison
- `cta_click` - When user clicks a call-to-action button
- `filter_used` - When user applies search filters

## Customization

### Adding Products

Edit `data/products.json` to add or modify pool kits.

### Adding Guides

Create MDX files in `content/guides/` and they'll automatically appear in the guides section.

### Styling

Customize colors and design tokens in `app/globals.css` using CSS variables.

## Performance Metrics

- Lighthouse Score: 90+
- Core Web Vitals: All green
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1

## License

MIT

## Support

For issues or questions, please open an issue on GitHub or contact support@poolzilla.com.
# products.poolzilla

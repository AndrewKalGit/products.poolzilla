export function trackEvent(eventName: string, eventData?: Record<string, any>) {
  if (typeof window !== "undefined" && (window as any).gtag) {
    ;(window as any).gtag("event", eventName, eventData)
  }
}

export function trackPageView(pagePath: string) {
  if (typeof window !== "undefined" && (window as any).gtag) {
    ;(window as any).gtag("config", process.env.NEXT_PUBLIC_GA4_ID, {
      page_path: pagePath,
    })
  }
}

export function trackQuizCompletion(recommendedProducts: string[]) {
  trackEvent("quiz_completed", {
    recommended_products: recommendedProducts.join(","),
  })
}

export function trackProductClick(productId: string, productName: string) {
  trackEvent("product_click", {
    product_id: productId,
    product_name: productName,
  })
}

export function trackGuideView(guideSlug: string, guideTitle: string) {
  trackEvent("guide_view", {
    guide_slug: guideSlug,
    guide_title: guideTitle,
  })
}

export function trackSearch(query: string, resultCount: number) {
  trackEvent("search", {
    search_query: query,
    result_count: resultCount,
  })
}

export function trackComparison(product1Id: string, product2Id: string) {
  trackEvent("comparison_viewed", {
    product_1_id: product1Id,
    product_2_id: product2Id,
  })
}

export function trackCTAClick(ctaName: string, destination: string) {
  trackEvent("cta_click", {
    cta_name: ctaName,
    destination: destination,
  })
}

export function trackFilterUsage(filterType: string, filterValue: string) {
  trackEvent("filter_used", {
    filter_type: filterType,
    filter_value: filterValue,
  })
}

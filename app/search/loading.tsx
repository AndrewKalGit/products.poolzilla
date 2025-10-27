import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function SearchLoading() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-12">
            <div className="h-10 bg-muted rounded-lg w-48 mb-4 animate-pulse" />
            <div className="h-6 bg-muted rounded-lg w-96 animate-pulse" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-20">
                <div className="h-6 bg-muted rounded-lg w-24 mb-4 animate-pulse" />
                <div className="space-y-3">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-4 bg-muted rounded-lg animate-pulse" />
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
                  <div className="h-6 bg-muted rounded-lg w-48 mb-4" />
                  <div className="h-4 bg-muted rounded-lg w-full mb-2" />
                  <div className="h-4 bg-muted rounded-lg w-5/6" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

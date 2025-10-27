"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowRight } from "lucide-react"
import products from "@/data/products.json"
import { trackQuizCompletion, trackCTAClick } from "@/lib/analytics"

type QuizAnswers = {
  yardSize: "small" | "medium" | "large" | null
  budget: "under1500" | "1500to2500" | "over2500" | null
  experience: "new" | "seasoned" | null
  saltPreference: "yes" | "no" | null
  delivery: "nj" | "nationwide" | null
}

export default function QuizPage() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<QuizAnswers>({
    yardSize: null,
    budget: null,
    experience: null,
    saltPreference: null,
    delivery: null,
  })
  const [results, setResults] = useState<any[] | null>(null)

  useEffect(() => {
    document.title = "Pool Finder Quiz | Poolzilla"
    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Take our interactive pool finder quiz to get personalized recommendations for the perfect above-ground pool kit for your yard and budget.",
      )
    }
  }, [])

  const questions = [
    {
      id: "yardSize",
      title: "What's your yard size?",
      options: [
        { value: "small", label: "Small (under 500 sq ft)" },
        { value: "medium", label: "Medium (500-1000 sq ft)" },
        { value: "large", label: "Large (over 1000 sq ft)" },
      ],
    },
    {
      id: "budget",
      title: "What's your budget?",
      options: [
        { value: "under1500", label: "Under $1,500" },
        { value: "1500to2500", label: "$1,500 - $2,500" },
        { value: "over2500", label: "Over $2,500" },
      ],
    },
    {
      id: "experience",
      title: "Pool experience level?",
      options: [
        { value: "new", label: "New to pools" },
        { value: "seasoned", label: "Experienced" },
      ],
    },
    {
      id: "saltPreference",
      title: "Salt-friendly preference?",
      options: [
        { value: "yes", label: "Yes, salt chlorinator" },
        { value: "no", label: "No, traditional chlorine" },
      ],
    },
    {
      id: "delivery",
      title: "Delivery location?",
      options: [
        { value: "nj", label: "NJ area" },
        { value: "nationwide", label: "Nationwide" },
      ],
    },
  ]

  const handleAnswer = (value: string) => {
    const currentQuestion = questions[step]
    setAnswers({
      ...answers,
      [currentQuestion.id]: value,
    })

    // Auto-advance after 500ms to show the highlight
    setTimeout(() => {
      if (step < questions.length - 1) {
        setStep(step + 1)
      } else {
        calculateResults()
      }
    }, 500)
  }

  const calculateResults = () => {
    const scored = products.map((product: any) => {
      let score = 0

      // Yard size scoring
      if (answers.yardSize === "small" && product.diameter === "18 feet") score += 3
      if (answers.yardSize === "medium" && product.diameter === "20 feet") score += 3
      if (answers.yardSize === "large" && product.diameter === "24 feet") score += 3

      // Budget scoring
      if (answers.budget === "under1500" && product.price < 1500) score += 3
      if (answers.budget === "1500to2500" && product.price >= 1500 && product.price <= 2500) score += 3
      if (answers.budget === "over2500" && product.price > 2500) score += 3

      // Experience scoring
      if (answers.experience === "new" && product.brand === "Easten") score += 2
      if (answers.experience === "seasoned" && product.brand === "Atlantis") score += 2

      // Salt preference
      if (answers.saltPreference === "yes" && product.saltFriendly) score += 2
      if (answers.saltPreference === "no" && !product.saltFriendly) score += 2

      return { ...product, score }
    })

    scored.sort((a, b) => b.score - a.score)
    const topResults = scored.slice(0, 3)
    setResults(topResults)

    trackQuizCompletion(topResults.map((p) => p.id))
  }

  const currentQuestion = questions[step]

  return (
    <>
      <Header />
      <main className="min-h-screen bg-muted/30">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {!results ? (
            <div className="bg-white rounded-xl shadow-lg p-8">
              {/* Progress */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h1 className="text-3xl font-bold text-foreground">Pool Finder Quiz</h1>
                  <span className="text-sm text-foreground/60">
                    {step + 1} of {questions.length}
                  </span>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((step + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">{currentQuestion.title}</h2>
                <div className="space-y-3">
                  {currentQuestion.options.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleAnswer(option.value)}
                      className={`w-full p-4 text-left border-2 rounded-lg transition ${
                        answers[currentQuestion.id as keyof QuizAnswers] === option.value
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <span className="font-semibold text-foreground">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(Math.max(0, step - 1))}
                  disabled={step === 0}
                  className="flex-1 px-4 py-3 border border-border rounded-lg font-semibold text-foreground hover:bg-muted disabled:opacity-50 transition"
                >
                  Back
                </button>
              </div>
            </div>
          ) : (
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Your Recommended Pools</h1>
              <p className="text-foreground/70 mb-8">Based on your answers, here are the best pools for you:</p>

              <div className="space-y-6 mb-8">
                {results.map((product, idx) => (
                  <div key={product.id} className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-primary">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm font-bold bg-primary text-primary-foreground px-3 py-1 rounded-full">
                            #{idx + 1} Match
                          </span>
                        </div>
                        <h2 className="text-2xl font-bold text-foreground">{product.title}</h2>
                        <p className="text-foreground/70">{product.bestFor}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold text-primary">{product.priceRange}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      <div>
                        <p className="text-sm text-foreground/60 mb-1">Size</p>
                        <p className="font-semibold text-foreground">{product.diameter}</p>
                      </div>
                      <div>
                        <p className="text-sm text-foreground/60 mb-1">Depth</p>
                        <p className="font-semibold text-foreground">{product.depth}</p>
                      </div>
                      <div>
                        <p className="text-sm text-foreground/60 mb-1">Capacity</p>
                        <p className="font-semibold text-foreground">{product.capacity}</p>
                      </div>
                      <div>
                        <p className="text-sm text-foreground/60 mb-1">Salt-Friendly</p>
                        <p className="font-semibold text-foreground">{product.saltFriendly ? "Yes" : "No"}</p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <p className="text-sm font-semibold text-foreground/60 mb-2">Key Features:</p>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {product.features.map((feature: string, i: number) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                            <span className="text-primary mt-1">✓</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={product.shopifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackCTAClick("quiz_result_shop", product.shopifyUrl)}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
                    >
                      Shop Now on Poolzilla
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                ))}
              </div>

              <button
                onClick={() => {
                  setStep(0)
                  setAnswers({
                    yardSize: null,
                    budget: null,
                    experience: null,
                    saltPreference: null,
                    delivery: null,
                  })
                  setResults(null)
                }}
                className="w-full px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition"
              >
                Retake Quiz
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}

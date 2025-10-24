"use client"

import { useState } from "react"
import { GeneratorForm } from "./generator-form"
import { ResultsGallery } from "./results-gallery"
import { Loader, AlertCircle } from "lucide-react"

export function BlueprintGenerator() {
  const [results, setResults] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [warning, setWarning] = useState<string | null>(null)

  const handleGenerate = async (formData: any) => {
    setIsLoading(true)
    setError(null)
    setWarning(null)

    try {
      const response = await fetch("/api/blueprints/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt:
            formData.aiPrompt ||
            `A ${formData.style} floor plan with ${formData.roomTypes.join(", ")}${formData.features?.length > 0 ? ` featuring ${formData.features.join(", ")}` : ""}`,
          roomTypes: formData.roomTypes,
          dimensions: formData.dimensions,
          style: formData.style,
          features: formData.features,
          modelType: formData.modelType,
          quality: formData.quality,
        }),
      })

      if (!response.ok) {
        const contentType = response.headers.get("content-type")
        let errorMessage = "Failed to generate blueprint"

        if (contentType?.includes("application/json")) {
          try {
            const errorData = await response.json()
            errorMessage = errorData.error || errorMessage
          } catch (e) {
            errorMessage = `Server error (${response.status}). Please ensure the backend is running.`
          }
        } else {
          errorMessage = `Server error (${response.status}). Please ensure the backend is running.`
        }

        throw new Error(errorMessage)
      }

      const contentType = response.headers.get("content-type")
      if (!contentType?.includes("application/json")) {
        throw new Error("Invalid response from server")
      }

      const data = await response.json()

      if (data.source === "mock") {
        setWarning(data.warning || "Using sample floor plan for demonstration")
      }

      setResults([data, ...results])
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An error occurred during generation"
      setError(errorMessage)
      console.error("[v0] Blueprint generation error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <GeneratorForm onGenerate={handleGenerate} isLoading={isLoading} />
        </div>

        <div className="lg:col-span-2">
          {isLoading && (
            <div className="flex flex-col items-center justify-center h-96 bg-secondary rounded-lg border border-border">
              <Loader className="w-12 h-12 text-primary animate-spin mb-4" />
              <p className="text-lg font-semibold">Generating your blueprint...</p>
              <p className="text-sm text-foreground/60 mt-2">This may take a moment</p>
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-red-800 dark:text-red-200">Error</p>
                  <p className="text-sm mt-1 text-red-700 dark:text-red-300">{error}</p>
                  <p className="text-xs mt-2 opacity-75 text-red-600 dark:text-red-400">
                    Backend server not running at {process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}. Using
                    mock data instead.
                  </p>
                </div>
              </div>
            </div>
          )}

          {warning && (
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg mb-4">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-amber-800 dark:text-amber-200">Demo Mode</p>
                  <p className="text-sm mt-1 text-amber-700 dark:text-amber-300">{warning}</p>
                </div>
              </div>
            </div>
          )}

          {!isLoading && results.length > 0 && <ResultsGallery results={results} />}

          {!isLoading && results.length === 0 && !error && (
            <div className="flex flex-col items-center justify-center h-96 bg-secondary rounded-lg border border-border border-dashed">
              <div className="text-5xl mb-4">🏗️</div>
              <p className="text-lg font-semibold">No blueprints generated yet</p>
              <p className="text-sm text-foreground/60 mt-2">
                Fill out the form and click generate to create your first blueprint
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

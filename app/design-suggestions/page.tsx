"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Spinner } from "@/components/ui/spinner"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { generateDesignSuggestions } from "@/lib/analysis-client"
import { AlertCircle, Lightbulb, Palette } from "lucide-react"

const DESIGN_STYLES = [
  { value: "modern", label: "Modern", description: "Clean lines, minimalist approach" },
  { value: "minimalist", label: "Minimalist", description: "Less is more philosophy" },
  { value: "traditional", label: "Traditional", description: "Classic and timeless" },
  { value: "industrial", label: "Industrial", description: "Raw materials and exposed elements" },
  { value: "scandinavian", label: "Scandinavian", description: "Light, functional, cozy" },
  { value: "bohemian", label: "Bohemian", description: "Eclectic and artistic" },
  { value: "contemporary", label: "Contemporary", description: "Current trends and styles" },
  { value: "rustic", label: "Rustic", description: "Warm and natural materials" },
]

export default function DesignSuggestionsPage() {
  const [floorPlanDescription, setFloorPlanDescription] = useState("")
  const [selectedStyle, setSelectedStyle] = useState("modern")
  const [requirements, setRequirements] = useState("")
  const [suggestions, setSuggestions] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGenerateSuggestions = async () => {
    if (!floorPlanDescription.trim()) {
      setError("Please describe your floor plan")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const result = await generateDesignSuggestions(floorPlanDescription, selectedStyle, requirements)
      setSuggestions(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate suggestions")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background py-12 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 flex items-center gap-3">
            <Lightbulb className="w-10 h-10 text-primary" />
            Design Suggestions
          </h1>
          <p className="text-lg text-muted-foreground">
            Get AI-powered design recommendations tailored to your floor plan and style preferences
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Design Preferences</CardTitle>
                <CardDescription>Customize your design suggestions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">Floor Plan Description</label>
                  <Textarea
                    placeholder="Describe your floor plan: room types, dimensions, layout, special features..."
                    value={floorPlanDescription}
                    onChange={(e) => setFloorPlanDescription(e.target.value)}
                    className="min-h-24"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-3 block flex items-center gap-2">
                    <Palette className="w-4 h-4" />
                    Design Style
                  </label>
                  <div className="space-y-2">
                    {DESIGN_STYLES.map((style) => (
                      <label
                        key={style.value}
                        className="flex items-start gap-3 cursor-pointer p-2 rounded hover:bg-muted"
                      >
                        <input
                          type="radio"
                          name="style"
                          value={style.value}
                          checked={selectedStyle === style.value}
                          onChange={(e) => setSelectedStyle(e.target.value)}
                          className="mt-1"
                        />
                        <div>
                          <p className="font-medium text-sm">{style.label}</p>
                          <p className="text-xs text-muted-foreground">{style.description}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Special Requirements</label>
                  <Textarea
                    placeholder="e.g., pet-friendly, eco-friendly, budget-conscious, accessibility needs..."
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    className="min-h-20"
                  />
                </div>

                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <Button onClick={handleGenerateSuggestions} disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <Spinner className="mr-2 h-4 w-4" />
                      Generating...
                    </>
                  ) : (
                    "Get Design Suggestions"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            {suggestions ? (
              <Card className="border-primary/50 bg-primary/5">
                <CardHeader>
                  <CardTitle>Your Design Suggestions</CardTitle>
                  <CardDescription>
                    Personalized recommendations for your {selectedStyle} style floor plan
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm dark:prose-invert max-w-none">
                    <div className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">{suggestions}</div>
                  </div>
                  <Button onClick={() => setSuggestions(null)} variant="outline" className="mt-6 w-full">
                    Get New Suggestions
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-dashed">
                <CardContent className="flex flex-col items-center justify-center h-96">
                  <Lightbulb className="w-16 h-16 text-muted-foreground/30 mb-4" />
                  <p className="text-lg font-semibold text-muted-foreground mb-2">No suggestions yet</p>
                  <p className="text-sm text-muted-foreground text-center">
                    Fill out the form and click "Get Design Suggestions" to receive personalized recommendations
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

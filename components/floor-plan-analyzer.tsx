"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Spinner } from "@/components/ui/spinner"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { analyzeFloorPlan, generateDesignSuggestions, describeFloorPlan } from "@/lib/analysis-client"
import { AlertCircle, Zap } from "lucide-react"

interface FloorPlanAnalyzerProps {
  imageUrl?: string
  imageDescription?: string
  onAnalysisComplete?: (analysis: string) => void
}

export function FloorPlanAnalyzer({ imageUrl, imageDescription, onAnalysisComplete }: FloorPlanAnalyzerProps) {
  const [activeTab, setActiveTab] = useState("analyze")
  const [floorPlanDetails, setFloorPlanDetails] = useState(imageDescription || "")
  const [style, setStyle] = useState("modern")
  const [requirements, setRequirements] = useState("")
  const [analysis, setAnalysis] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAnalyze = async () => {
    if (!floorPlanDetails.trim()) {
      setError("Please describe the floor plan")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const result = await analyzeFloorPlan(imageDescription || "", floorPlanDetails)
      setAnalysis(result)
      onAnalysisComplete?.(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDesignSuggestions = async () => {
    if (!floorPlanDetails.trim()) {
      setError("Please describe the floor plan")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const result = await generateDesignSuggestions(floorPlanDetails, style, requirements)
      setAnalysis(result)
      onAnalysisComplete?.(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate suggestions")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDescribe = async () => {
    if (!imageUrl) {
      setError("No image URL provided")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const result = await describeFloorPlan(imageUrl, floorPlanDetails)
      setAnalysis(result)
      onAnalysisComplete?.(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to describe floor plan")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="analyze">Analyze</TabsTrigger>
          <TabsTrigger value="design">Design</TabsTrigger>
          <TabsTrigger value="describe">Describe</TabsTrigger>
        </TabsList>

        <TabsContent value="analyze" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Floor Plan Analysis
              </CardTitle>
              <CardDescription>Get detailed architectural insights about your floor plan</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Floor Plan Details</label>
                <Textarea
                  placeholder="Describe your floor plan: room types, dimensions, layout, special features..."
                  value={floorPlanDetails}
                  onChange={(e) => setFloorPlanDetails(e.target.value)}
                  className="min-h-32"
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button onClick={handleAnalyze} disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Spinner className="mr-2 h-4 w-4" />
                    Analyzing...
                  </>
                ) : (
                  "Analyze Floor Plan"
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="design" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Design Suggestions
              </CardTitle>
              <CardDescription>Get AI-powered design recommendations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Floor Plan Details</label>
                <Textarea
                  placeholder="Describe your floor plan..."
                  value={floorPlanDetails}
                  onChange={(e) => setFloorPlanDetails(e.target.value)}
                  className="min-h-24"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Design Style</label>
                  <select
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  >
                    <option value="modern">Modern</option>
                    <option value="minimalist">Minimalist</option>
                    <option value="traditional">Traditional</option>
                    <option value="industrial">Industrial</option>
                    <option value="scandinavian">Scandinavian</option>
                    <option value="bohemian">Bohemian</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Special Requirements</label>
                  <input
                    type="text"
                    placeholder="e.g., pet-friendly, eco-friendly"
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  />
                </div>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button onClick={handleDesignSuggestions} disabled={isLoading} className="w-full">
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
        </TabsContent>

        <TabsContent value="describe" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Describe Floor Plan
              </CardTitle>
              <CardDescription>Get a detailed description of your floor plan image</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {imageUrl && (
                <div className="relative w-full h-64 bg-muted rounded-lg overflow-hidden">
                  <img src={imageUrl || "/placeholder.svg"} alt="Floor plan" className="w-full h-full object-cover" />
                </div>
              )}

              <div>
                <label className="text-sm font-medium mb-2 block">Additional Context</label>
                <Textarea
                  placeholder="Any additional context about the floor plan..."
                  value={floorPlanDetails}
                  onChange={(e) => setFloorPlanDetails(e.target.value)}
                  className="min-h-24"
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button onClick={handleDescribe} disabled={isLoading || !imageUrl} className="w-full">
                {isLoading ? (
                  <>
                    <Spinner className="mr-2 h-4 w-4" />
                    Describing...
                  </>
                ) : (
                  "Describe Floor Plan"
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {analysis && (
        <Card className="border-primary/50 bg-primary/5">
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{analysis}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

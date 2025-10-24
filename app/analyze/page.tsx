"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FloorPlanAnalyzer } from "@/components/floor-plan-analyzer"
import { Upload, ImageIcon } from "lucide-react"

const SAMPLE_FLOOR_PLANS = [
  {
    id: 1,
    name: "Modern Apartment",
    image: "/floor-plan-thumbnail.jpg",
    description: "2-bedroom modern apartment with open living area, kitchen, 2 bathrooms, and balcony",
  },
  {
    id: 2,
    name: "Architectural Blueprint",
    image: "/architectural-blueprint.jpg",
    description: "Contemporary house design with multiple levels, large windows, and modern roof structure",
  },
  {
    id: 3,
    name: "Blueprint Technical",
    image: "/blueprint-thumbnail.png",
    description: "Technical architectural blueprint with detailed measurements and specifications",
  },
]

export default function AnalyzePage() {
  const [selectedFloorPlan, setSelectedFloorPlan] = useState<(typeof SAMPLE_FLOOR_PLANS)[0] | null>(null)
  const [customImage, setCustomImage] = useState<string | null>(null)
  const [customDescription, setCustomDescription] = useState("")

  return (
    <main className="min-h-screen bg-background py-12 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Floor Plan Analyzer</h1>
          <p className="text-lg text-muted-foreground">
            Analyze floor plans, get design suggestions, and receive architectural insights powered by AI
          </p>
        </div>

        <Tabs defaultValue="samples" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="samples">Sample Floor Plans</TabsTrigger>
            <TabsTrigger value="custom">Upload Custom</TabsTrigger>
          </TabsList>

          <TabsContent value="samples" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              {SAMPLE_FLOOR_PLANS.map((plan) => (
                <Card
                  key={plan.id}
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    selectedFloorPlan?.id === plan.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedFloorPlan(plan)}
                >
                  <CardContent className="p-0">
                    <div className="relative w-full h-48 bg-muted overflow-hidden rounded-t-lg">
                      <img
                        src={plan.image || "/placeholder.svg"}
                        alt={plan.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-foreground">{plan.name}</h3>
                      <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {selectedFloorPlan && (
              <div className="space-y-6">
                <Card className="border-primary/50 bg-primary/5">
                  <CardHeader>
                    <CardTitle>{selectedFloorPlan.name}</CardTitle>
                    <CardDescription>{selectedFloorPlan.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative w-full h-96 bg-muted rounded-lg overflow-hidden">
                      <img
                        src={selectedFloorPlan.image || "/placeholder.svg"}
                        alt={selectedFloorPlan.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </CardContent>
                </Card>

                <FloorPlanAnalyzer
                  imageUrl={selectedFloorPlan.image}
                  imageDescription={selectedFloorPlan.description}
                />
              </div>
            )}
          </TabsContent>

          <TabsContent value="custom" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Upload Your Floor Plan
                </CardTitle>
                <CardDescription>Upload an image or provide a URL to analyze your custom floor plan</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Floor Plan Image URL</label>
                    <input
                      type="url"
                      placeholder="https://example.com/floor-plan.jpg"
                      onChange={(e) => setCustomImage(e.target.value)}
                      className="w-full px-4 py-2 border border-input rounded-lg bg-background"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Floor Plan Description</label>
                    <textarea
                      placeholder="Describe your floor plan in detail..."
                      value={customDescription}
                      onChange={(e) => setCustomDescription(e.target.value)}
                      className="w-full px-4 py-2 border border-input rounded-lg bg-background min-h-32"
                    />
                  </div>

                  {customImage && (
                    <div className="relative w-full h-64 bg-muted rounded-lg overflow-hidden">
                      <img
                        src={customImage || "/placeholder.svg"}
                        alt="Custom floor plan"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {customImage && customDescription && (
                    <FloorPlanAnalyzer imageUrl={customImage} imageDescription={customDescription} />
                  )}

                  {!customImage && !customDescription && (
                    <div className="flex flex-col items-center justify-center h-64 bg-muted rounded-lg border-2 border-dashed border-border">
                      <ImageIcon className="w-12 h-12 text-muted-foreground mb-4" />
                      <p className="text-muted-foreground">Enter an image URL and description to get started</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}

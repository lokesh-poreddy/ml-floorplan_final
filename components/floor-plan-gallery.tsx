"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Lightbulb, Palette } from "lucide-react"

const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Modern Apartment",
    image: "/floor-plan-thumbnail.jpg",
    description: "2-bedroom modern apartment with open living area",
    features: ["Open Layout", "Modern Design", "Balcony"],
  },
  {
    id: 2,
    title: "Contemporary House",
    image: "/architectural-blueprint.jpg",
    description: "Multi-level contemporary home with large windows",
    features: ["Multi-Level", "Natural Light", "Modern"],
  },
  {
    id: 3,
    title: "Technical Blueprint",
    image: "/blueprint-thumbnail.png",
    description: "Detailed architectural blueprint with specifications",
    features: ["Technical", "Detailed", "Professional"],
  },
]

export function FloorPlanGallery() {
  return (
    <section className="py-20 px-4 md:px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Explore Floor Plans</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Analyze real floor plans, get design suggestions, and discover architectural insights powered by AI
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {GALLERY_ITEMS.map((item) => (
            <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-0">
                <div className="relative w-full h-48 bg-muted overflow-hidden">
                  <img src={item.image || "/placeholder.svg"} alt={item.title} className="w-full h-full object-cover" />
                </div>
              </CardContent>
              <CardHeader>
                <CardTitle className="text-lg">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {item.features.map((feature) => (
                    <span key={feature} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                      {feature}
                    </span>
                  ))}
                </div>
                <Link href="/analyze" className="block">
                  <Button variant="outline" className="w-full gap-2 bg-transparent">
                    Analyze
                    <Zap className="w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* AI Features Highlight */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="border-primary/50 bg-primary/5">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-primary" />
                <CardTitle className="text-lg">Analyze</CardTitle>
              </div>
              <CardDescription>Get detailed architectural insights</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Receive comprehensive analysis of room layouts, space efficiency, traffic flow, and design highlights.
              </p>
              <Link href="/analyze">
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  Start Analyzing
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-primary/50 bg-primary/5">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb className="w-5 h-5 text-primary" />
                <CardTitle className="text-lg">Design</CardTitle>
              </div>
              <CardDescription>Get personalized design suggestions</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Receive AI-powered recommendations for colors, furniture, lighting, and materials tailored to your
                style.
              </p>
              <Link href="/design-suggestions">
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  Get Suggestions
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-primary/50 bg-primary/5">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Palette className="w-5 h-5 text-primary" />
                <CardTitle className="text-lg">Generate</CardTitle>
              </div>
              <CardDescription>Create blueprints from descriptions</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Use AI to generate professional floor plans and blueprints from simple text descriptions.
              </p>
              <Link href="/generator">
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  Start Generating
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

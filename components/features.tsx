"use client"

import { Card } from "@/components/ui/card"
import { Zap, Palette, Download, Lock, Brain, Lightbulb } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Generate complete blueprints in under 2 minutes with our advanced AI technology",
  },
  {
    icon: Brain,
    title: "AI Analysis",
    description: "Get detailed architectural insights and space efficiency analysis powered by Perplexity AI",
  },
  {
    icon: Lightbulb,
    title: "Design Suggestions",
    description: "Receive personalized design recommendations for colors, furniture, and materials",
  },
  {
    icon: Palette,
    title: "Customizable Designs",
    description: "Full control over architectural style, layout, and design preferences",
  },
  {
    icon: Download,
    title: "Multiple Formats",
    description: "Export your blueprints as PDF, PNG, SVG, or CAD-compatible formats",
  },
  {
    icon: Lock,
    title: "Secure & Private",
    description: "Your designs are encrypted and stored securely with enterprise-grade protection",
  },
]

export function Features() {
  return (
    <section className="py-20 px-4 md:px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Powerful Features</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to create professional architectural blueprints with AI-powered analysis and design
            suggestions
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="space-y-4">
                  {/* Icon */}
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  {/* Content */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

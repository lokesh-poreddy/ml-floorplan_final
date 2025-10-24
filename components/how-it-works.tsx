"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const steps = [
  {
    number: "01",
    title: "Describe Your Project",
    description: "Tell us about your building type, size, style preferences, and specific requirements",
  },
  {
    number: "02",
    title: "AI Generates Blueprint",
    description: "Our advanced AI analyzes your input and creates a detailed architectural blueprint",
  },
  {
    number: "03",
    title: "Review & Customize",
    description: "Review the generated blueprint and make adjustments to match your vision",
  },
  {
    number: "04",
    title: "Export & Share",
    description: "Download your blueprint in multiple formats or share with your team instantly",
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 px-4 md:px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Simple, intuitive process to create professional blueprints
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[calc(100%-60%)] h-0.5 bg-border" />
              )}

              <Card className="p-6 h-full relative z-10">
                <div className="space-y-4">
                  {/* Step Number */}
                  <Badge className="w-fit bg-primary text-primary-foreground text-base px-3 py-1">{step.number}</Badge>

                  {/* Content */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

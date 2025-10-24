"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, CheckCircle } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 px-4 md:px-6 bg-card">
      <div className="max-w-4xl mx-auto">
        <Card className="p-8 md:p-12 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <div className="space-y-6">
            {/* Header */}
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Ready to Create Your Blueprint?</h2>
              <p className="text-lg text-muted-foreground">
                Join thousands of architects and designers who are already using AI to accelerate their workflow
              </p>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "No design experience required",
                "Professional-grade results",
                "Save hours on design work",
                "Unlimited revisions",
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/generator" className="flex-1">
                <Button size="lg" className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="flex-1 bg-transparent">
                Contact Sales
              </Button>
            </div>

            {/* Footer Text */}
            <p className="text-sm text-muted-foreground text-center">
              No credit card required. Get started in seconds.
            </p>
          </div>
        </Card>
      </div>
    </section>
  )
}

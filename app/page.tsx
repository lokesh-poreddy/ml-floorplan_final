import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { FloorPlanGallery } from "@/components/floor-plan-gallery"
import { HowItWorks } from "@/components/how-it-works"
import { CTA } from "@/components/cta"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <FloorPlanGallery />
      <HowItWorks />
      <CTA />
    </main>
  )
}

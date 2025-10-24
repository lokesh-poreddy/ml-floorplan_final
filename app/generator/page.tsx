"use client"

import { useState } from "react"
import { BlueprintForm } from "@/components/blueprint-form"
import { BlueprintResults } from "@/components/blueprint-results"

interface BlueprintFormData {
  prompt: string
}

export default function GeneratorPage() {
  const [generatedBlueprint, setGeneratedBlueprint] = useState<BlueprintFormData | null>(null)

  const handleFormSubmit = (data: BlueprintFormData) => {
    setGeneratedBlueprint(data)
  }

  const handleEdit = () => {
    setGeneratedBlueprint(null)
  }

  return (
    <main className="min-h-screen bg-background py-12 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        {!generatedBlueprint ? (
          <>
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">AI Floor Plan Generator</h1>
              <p className="text-lg text-muted-foreground">
                Generate professional floor plans from simple descriptions
              </p>
            </div>

            <BlueprintForm onSubmit={handleFormSubmit} />
          </>
        ) : (
          <BlueprintResults prompt={generatedBlueprint.prompt} onEdit={handleEdit} />
        )}
      </div>
    </main>
  )
}

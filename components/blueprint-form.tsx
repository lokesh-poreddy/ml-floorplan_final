"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { blueprintAPI } from "@/lib/api-client"

interface BlueprintFormData {
  prompt: string
}

export function BlueprintForm({
  onSubmit,
}: {
  onSubmit: (data: BlueprintFormData) => void
}) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [prompt, setPrompt] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    if (!prompt.trim()) {
      setError("Please enter a prompt")
      setIsLoading(false)
      return
    }

    try {
      const result = await blueprintAPI.generateBlueprint({ prompt: prompt.trim() })
      onSubmit({ prompt: prompt.trim() })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate blueprint")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Generate Floor Plan</h2>
        <p className="text-muted-foreground">Describe the floor plan you want to generate</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Textarea
            placeholder="Describe your floor plan... e.g., 'Modern 3-bedroom apartment with open kitchen and living area'"
            value={prompt}
            onChange={(e) => {
              setPrompt(e.target.value)
              setError(null)
            }}
            rows={6}
            className="bg-card border-border resize-none text-base"
          />
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2 h-auto"
        >
          {isLoading ? "Generating..." : "Generate Floor Plan"}
        </Button>
      </form>
    </Card>
  )
}

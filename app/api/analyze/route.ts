import { type NextRequest, NextResponse } from "next/server"
import { createPerplexityClient } from "@/lib/perplexity-client"

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.PERPLEXITY_API_KEY

    if (!apiKey) {
      console.error("[v0] PERPLEXITY_API_KEY not configured")
      return NextResponse.json(
        {
          error: "Perplexity API key not configured",
          details: "Please add PERPLEXITY_API_KEY to your environment variables",
        },
        { status: 500 },
      )
    }

    const body = await request.json()
    const { type, imageDescription, floorPlanDetails, style, requirements, imageUrl, context } = body

    console.log("[v0] Analysis request type:", type)

    const client = createPerplexityClient(apiKey)

    let analysis: string

    switch (type) {
      case "analyze":
        analysis = await client.analyzeFloorPlan(imageDescription, floorPlanDetails)
        break
      case "design-suggestions":
        analysis = await client.generateDesignSuggestions(floorPlanDetails, style, requirements)
        break
      case "describe":
        analysis = await client.describeFloorPlan(imageUrl, context)
        break
      case "image-prompt":
        analysis = await client.generateImagePrompt(floorPlanDetails, style)
        break
      default:
        return NextResponse.json({ error: "Invalid analysis type" }, { status: 400 })
    }

    return NextResponse.json({ analysis }, { status: 200 })
  } catch (error) {
    console.error("[v0] Analysis error:", error)
    const errorMessage = error instanceof Error ? error.message : "Analysis failed"
    return NextResponse.json(
      {
        error: errorMessage,
        details: "Check that PERPLEXITY_API_KEY is valid and the API is accessible",
      },
      { status: 500 },
    )
  }
}

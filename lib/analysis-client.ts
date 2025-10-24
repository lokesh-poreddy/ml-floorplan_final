// Client-side utilities for calling the analysis API

interface AnalysisRequest {
  type: "analyze" | "design-suggestions" | "describe" | "image-prompt"
  imageDescription?: string
  floorPlanDetails?: string
  style?: string
  requirements?: string
  imageUrl?: string
  context?: string
}

async function parseJsonResponse(response: Response) {
  const contentType = response.headers.get("content-type")
  if (contentType?.includes("application/json")) {
    return await response.json()
  }
  const text = await response.text()
  throw new Error(`Expected JSON response, got: ${text.substring(0, 100)}`)
}

export async function analyzeFloorPlan(imageDescription: string, floorPlanDetails: string): Promise<string> {
  const response = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "analyze",
      imageDescription,
      floorPlanDetails,
    }),
  })

  if (!response.ok) {
    try {
      const error = await parseJsonResponse(response)
      throw new Error(error.error || "Analysis failed")
    } catch (e) {
      throw new Error(`Analysis failed: ${response.statusText}`)
    }
  }

  const data = await parseJsonResponse(response)
  return data.analysis
}

export async function generateDesignSuggestions(
  floorPlanDetails: string,
  style: string,
  requirements: string,
): Promise<string> {
  const response = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "design-suggestions",
      floorPlanDetails,
      style,
      requirements,
    }),
  })

  if (!response.ok) {
    try {
      const error = await parseJsonResponse(response)
      throw new Error(error.error || "Failed to generate suggestions")
    } catch (e) {
      throw new Error(`Failed to generate suggestions: ${response.statusText}`)
    }
  }

  const data = await parseJsonResponse(response)
  return data.analysis
}

export async function describeFloorPlan(imageUrl: string, context: string): Promise<string> {
  const response = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "describe",
      imageUrl,
      context,
    }),
  })

  if (!response.ok) {
    try {
      const error = await parseJsonResponse(response)
      throw new Error(error.error || "Failed to describe floor plan")
    } catch (e) {
      throw new Error(`Failed to describe floor plan: ${response.statusText}`)
    }
  }

  const data = await parseJsonResponse(response)
  return data.analysis
}

export async function generateImagePrompt(floorPlanDetails: string, style: string): Promise<string> {
  const response = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "image-prompt",
      floorPlanDetails,
      style,
    }),
  })

  if (!response.ok) {
    try {
      const error = await parseJsonResponse(response)
      throw new Error(error.error || "Failed to generate image prompt")
    } catch (e) {
      throw new Error(`Failed to generate image prompt: ${response.statusText}`)
    }
  }

  const data = await parseJsonResponse(response)
  return data.analysis
}

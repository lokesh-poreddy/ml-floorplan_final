import { type NextRequest, NextResponse } from "next/server"

interface BlueprintRequest {
  prompt: string
}

// Mock data for development when backend is unavailable
const mockBlueprints = [
  {
    id: "mock-1",
    prompt: "Modern 2-bedroom apartment with open kitchen",
    blueprintUrl: "/floor-plan.jpg",
    thumbnail: "/floor-plan-thumbnail.jpg",
  },
  {
    id: "mock-2",
    prompt: "Contemporary house with garden",
    blueprintUrl: "/architectural-blueprint.jpg",
    thumbnail: "/blueprint-thumbnail.png",
  },
]

async function generateBlueprintWithAI(prompt: string) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

  try {
    console.log("[v0] Attempting to connect to backend at:", apiUrl)

    const response = await fetch(`${apiUrl}/api/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
      signal: AbortSignal.timeout(5000), // 5 second timeout
    })

    if (!response.ok) {
      throw new Error(`Backend returned status ${response.status}`)
    }

    const contentType = response.headers.get("content-type")
    if (!contentType?.includes("application/json")) {
      throw new Error("Backend returned non-JSON response")
    }

    const data = await response.json()

    return {
      id: `blueprint-${Date.now()}`,
      prompt,
      createdAt: new Date().toISOString(),
      status: "completed",
      blueprintUrl: data.image_url || "/floor-plan.jpg",
      thumbnail: data.thumbnail_url || "/floor-plan-thumbnail.jpg",
      datasetSource: "bankole/floor-plans-dataset",
      source: "backend",
    }
  } catch (error) {
    console.error("[v0] Backend API error:", error)

    console.log("[v0] Backend unavailable, using mock data for development")
    const mockBlueprint = mockBlueprints[Math.floor(Math.random() * mockBlueprints.length)]

    return {
      id: `blueprint-${Date.now()}`,
      prompt,
      createdAt: new Date().toISOString(),
      status: "completed",
      blueprintUrl: mockBlueprint.blueprintUrl,
      thumbnail: mockBlueprint.thumbnail,
      datasetSource: "bankole/floor-plans-dataset",
      source: "mock",
      warning:
        "Backend server not available. Using sample floor plan. To use real generation, start the Python backend at http://localhost:8000",
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: BlueprintRequest = await request.json()

    if (!body.prompt || !body.prompt.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
    }

    const blueprint = await generateBlueprintWithAI(body.prompt)

    return NextResponse.json(blueprint, { status: 201 })
  } catch (error) {
    console.error("[v0] Blueprint generation error:", error)
    return NextResponse.json(
      {
        error: "Failed to generate blueprint",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

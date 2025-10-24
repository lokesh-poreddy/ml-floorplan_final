import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for demo purposes
// In production, use a database like Supabase, Neon, or MongoDB
const blueprints: any[] = []

export async function GET(request: NextRequest) {
  try {
    // Get query parameters for filtering
    const searchParams = request.nextUrl.searchParams
    const buildingType = searchParams.get("buildingType")
    const style = searchParams.get("style")

    let filtered = blueprints

    if (buildingType) {
      filtered = filtered.filter((b) => b.buildingType === buildingType)
    }

    if (style) {
      filtered = filtered.filter((b) => b.style === style)
    }

    return NextResponse.json(filtered)
  } catch (error) {
    console.error("Error fetching blueprints:", error)
    return NextResponse.json({ error: "Failed to fetch blueprints" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const blueprint = {
      id: `blueprint-${Date.now()}`,
      ...body,
      createdAt: new Date().toISOString(),
    }

    blueprints.push(blueprint)

    return NextResponse.json(blueprint, { status: 201 })
  } catch (error) {
    console.error("Error creating blueprint:", error)
    return NextResponse.json({ error: "Failed to create blueprint" }, { status: 500 })
  }
}

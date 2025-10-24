import { type NextRequest, NextResponse } from "next/server"

// Mock database
const blueprints: Record<string, any> = {}

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    const blueprint = blueprints[id]

    if (!blueprint) {
      return NextResponse.json({ error: "Blueprint not found" }, { status: 404 })
    }

    return NextResponse.json(blueprint)
  } catch (error) {
    console.error("Error fetching blueprint:", error)
    return NextResponse.json({ error: "Failed to fetch blueprint" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const body = await request.json()

    if (!blueprints[id]) {
      return NextResponse.json({ error: "Blueprint not found" }, { status: 404 })
    }

    blueprints[id] = {
      ...blueprints[id],
      ...body,
      updatedAt: new Date().toISOString(),
    }

    return NextResponse.json(blueprints[id])
  } catch (error) {
    console.error("Error updating blueprint:", error)
    return NextResponse.json({ error: "Failed to update blueprint" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    if (!blueprints[id]) {
      return NextResponse.json({ error: "Blueprint not found" }, { status: 404 })
    }

    delete blueprints[id]

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting blueprint:", error)
    return NextResponse.json({ error: "Failed to delete blueprint" }, { status: 500 })
  }
}

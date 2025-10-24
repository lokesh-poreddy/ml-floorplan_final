interface BlueprintRequest {
  prompt: string
}

interface Blueprint {
  id: string
  prompt: string
  createdAt: string
  status: string
  blueprintUrl: string
  thumbnail: string
  datasetSource: string
}

type BlueprintData = {}

class BlueprintAPIClient {
  private baseUrl = "/api/blueprints"

  async generateBlueprint(data: BlueprintRequest): Promise<Blueprint> {
    const response = await fetch(`${this.baseUrl}/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.error || "Failed to generate blueprint")
    }

    return response.json()
  }

  async getBlueprints(filters?: {
    buildingType?: string
    style?: string
  }): Promise<Blueprint[]> {
    const params = new URLSearchParams()

    if (filters?.buildingType) {
      params.append("buildingType", filters.buildingType)
    }

    if (filters?.style) {
      params.append("style", filters.style)
    }

    const query = params.toString()
    const url = query ? `${this.baseUrl}?${query}` : this.baseUrl

    const response = await fetch(url)

    if (!response.ok) {
      throw new Error("Failed to fetch blueprints")
    }

    return response.json()
  }

  async getBlueprint(id: string): Promise<Blueprint> {
    const response = await fetch(`${this.baseUrl}/${id}`)

    if (!response.ok) {
      throw new Error("Failed to fetch blueprint")
    }

    return response.json()
  }

  async updateBlueprint(id: string, data: Partial<BlueprintData>): Promise<Blueprint> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error("Failed to update blueprint")
    }

    return response.json()
  }

  async deleteBlueprint(id: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: "DELETE",
    })

    if (!response.ok) {
      throw new Error("Failed to delete blueprint")
    }
  }

  async downloadBlueprint(id: string, format: "pdf" | "png" | "svg" = "pdf"): Promise<Blob> {
    const response = await fetch(`${this.baseUrl}/${id}/download?format=${format}`)

    if (!response.ok) {
      throw new Error("Failed to download blueprint")
    }

    return response.blob()
  }
}

export const blueprintAPI = new BlueprintAPIClient()

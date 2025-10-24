// Perplexity AI client for floor plan analysis and design suggestions
interface PerplexityMessage {
  role: "user" | "assistant"
  content: string
}

interface PerplexityResponse {
  id: string
  model: string
  created: number
  choices: Array<{
    index: number
    message: {
      role: string
      content: string
    }
    finish_reason: string
  }>
  usage: {
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
  }
}

class PerplexityClient {
  private apiKey: string
  private baseUrl = "https://api.perplexity.ai"
  private model = "sonar-pro"

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async analyzeFloorPlan(imageDescription: string, floorPlanDetails: string): Promise<string> {
    const messages: PerplexityMessage[] = [
      {
        role: "user",
        content: `You are an expert architectural analyst. Analyze the following floor plan and provide detailed insights:

Floor Plan Description: ${imageDescription}
Floor Plan Details: ${floorPlanDetails}

Please provide:
1. Room layout analysis
2. Space efficiency assessment
3. Traffic flow evaluation
4. Potential improvements
5. Design highlights

Format your response in clear sections.`,
      },
    ]

    return this.callAPI(messages)
  }

  async generateDesignSuggestions(floorPlanDescription: string, style: string, requirements: string): Promise<string> {
    const messages: PerplexityMessage[] = [
      {
        role: "user",
        content: `As an interior design expert, provide design suggestions for this floor plan:

Floor Plan: ${floorPlanDescription}
Design Style: ${style}
Requirements: ${requirements}

Please suggest:
1. Color schemes
2. Furniture arrangement
3. Lighting solutions
4. Material recommendations
5. Decorative elements
6. Space optimization tips

Be specific and practical.`,
      },
    ]

    return this.callAPI(messages)
  }

  async describeFloorPlan(imageUrl: string, context: string): Promise<string> {
    const messages: PerplexityMessage[] = [
      {
        role: "user",
        content: `Describe this floor plan in detail: ${imageUrl}

Context: ${context}

Provide a comprehensive description including:
1. Overall layout
2. Room types and sizes
3. Architectural features
4. Functional areas
5. Notable design elements`,
      },
    ]

    return this.callAPI(messages)
  }

  async generateImagePrompt(floorPlanDescription: string, style: string): Promise<string> {
    const messages: PerplexityMessage[] = [
      {
        role: "user",
        content: `Generate a detailed, creative image generation prompt for creating a floor plan based on this description:

Description: ${floorPlanDescription}
Style: ${style}

The prompt should be suitable for image generation AI models like DALL-E or Midjourney. Make it detailed, specific, and visually descriptive. Include architectural details, materials, colors, and atmosphere.`,
      },
    ]

    return this.callAPI(messages)
  }

  private async callAPI(messages: PerplexityMessage[]): Promise<string> {
    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          max_tokens: 2000,
          temperature: 0.7,
        }),
      })

      if (!response.ok) {
        const contentType = response.headers.get("content-type")
        let errorMessage = "Unknown error"

        if (contentType?.includes("application/json")) {
          try {
            const error = await response.json()
            errorMessage = error.error?.message || error.message || "Unknown error"
          } catch (e) {
            errorMessage = `HTTP ${response.status}: ${response.statusText}`
          }
        } else {
          errorMessage = `HTTP ${response.status}: ${response.statusText}`
        }

        throw new Error(`Perplexity API error: ${errorMessage}`)
      }

      const data: PerplexityResponse = await response.json()

      if (data.choices && data.choices.length > 0) {
        return data.choices[0].message.content
      }

      throw new Error("No response from Perplexity API")
    } catch (error) {
      console.error("Perplexity API call failed:", error)
      throw error
    }
  }
}

export function createPerplexityClient(apiKey: string): PerplexityClient {
  return new PerplexityClient(apiKey)
}

"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, Sparkles } from "lucide-react"
import { generateImagePrompt } from "@/lib/analysis-client"
import { Spinner } from "@/components/ui/spinner"

interface GeneratorFormProps {
  onGenerate: (data: any) => void
  isLoading: boolean
}

export function GeneratorForm({ onGenerate, isLoading }: GeneratorFormProps) {
  const [roomTypes, setRoomTypes] = useState<string[]>(["living room", "bedroom"])
  const [newRoom, setNewRoom] = useState("")
  const [style, setStyle] = useState("modern")
  const [features, setFeatures] = useState<string[]>([])
  const [newFeature, setNewFeature] = useState("")
  const [dimensions, setDimensions] = useState<Record<string, number>>({})
  const [modelType, setModelType] = useState("dalle")
  const [quality, setQuality] = useState("standard")
  const [aiPrompt, setAiPrompt] = useState("")
  const [isGeneratingPrompt, setIsGeneratingPrompt] = useState(false)

  const addRoom = () => {
    if (newRoom.trim() && !roomTypes.includes(newRoom.trim())) {
      setRoomTypes([...roomTypes, newRoom.trim()])
      setNewRoom("")
    }
  }

  const removeRoom = (room: string) => {
    setRoomTypes(roomTypes.filter((r) => r !== room))
  }

  const addFeature = () => {
    if (newFeature.trim() && !features.includes(newFeature.trim())) {
      setFeatures([...features, newFeature.trim()])
      setNewFeature("")
    }
  }

  const removeFeature = (feature: string) => {
    setFeatures(features.filter((f) => f !== feature))
  }

  const handleGenerateAIPrompt = async () => {
    const floorPlanDescription = `A ${style} floor plan with ${roomTypes.join(", ")}${features.length > 0 ? ` featuring ${features.join(", ")}` : ""}`

    setIsGeneratingPrompt(true)
    try {
      const prompt = await generateImagePrompt(floorPlanDescription, style)
      setAiPrompt(prompt)
    } catch (error) {
      console.error("Failed to generate AI prompt:", error)
    } finally {
      setIsGeneratingPrompt(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onGenerate({
      roomTypes,
      style,
      features: features.length > 0 ? features : undefined,
      dimensions: Object.keys(dimensions).length > 0 ? dimensions : undefined,
      modelType,
      quality,
      aiPrompt: aiPrompt || undefined,
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-background border border-border rounded-lg p-6 sticky top-24 card-shadow"
    >
      <h2 className="text-2xl font-bold mb-6">Generate Blueprint</h2>

      {/* Room Types */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2">Room Types</label>
        <div className="flex gap-2 mb-3">
          <Input
            type="text"
            placeholder="Add room type..."
            value={newRoom}
            onChange={(e) => setNewRoom(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addRoom())}
            className="flex-1"
          />
          <Button type="button" onClick={addRoom} variant="outline" className="px-4 bg-transparent">
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {roomTypes.map((room) => (
            <div key={room} className="bg-primary text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
              {room}
              <button type="button" onClick={() => removeRoom(room)} className="hover:opacity-70">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Style */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2">Style</label>
        <select
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          className="w-full px-3 py-2 border border-border rounded-lg bg-background"
        >
          <option value="modern">Modern</option>
          <option value="traditional">Traditional</option>
          <option value="minimalist">Minimalist</option>
          <option value="industrial">Industrial</option>
          <option value="contemporary">Contemporary</option>
        </select>
      </div>

      {/* Features */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2">Features</label>
        <div className="flex gap-2 mb-3">
          <Input
            type="text"
            placeholder="Add feature..."
            value={newFeature}
            onChange={(e) => setNewFeature(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addFeature())}
            className="flex-1"
          />
          <Button type="button" onClick={addFeature} variant="outline" className="px-4 bg-transparent">
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {features.map((feature) => (
            <div
              key={feature}
              className="bg-secondary border border-border px-3 py-1 rounded-full text-sm flex items-center gap-2"
            >
              {feature}
              <button type="button" onClick={() => removeFeature(feature)} className="hover:opacity-70">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Model Type */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2">AI Model</label>
        <select
          value={modelType}
          onChange={(e) => setModelType(e.target.value)}
          className="w-full px-3 py-2 border border-border rounded-lg bg-background"
        >
          <option value="dalle">DALL-E 3</option>
          <option value="imagen">Google Imagen</option>
        </select>
      </div>

      {/* Quality */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2">Quality</label>
        <select
          value={quality}
          onChange={(e) => setQuality(e.target.value)}
          className="w-full px-3 py-2 border border-border rounded-lg bg-background"
        >
          <option value="standard">Standard</option>
          <option value="hd">HD</option>
        </select>
      </div>

      <div className="mb-6 p-4 bg-primary/10 rounded-lg border border-primary/20">
        <div className="flex items-center justify-between mb-3">
          <label className="block text-sm font-semibold flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            AI-Enhanced Prompt
          </label>
          <Button
            type="button"
            onClick={handleGenerateAIPrompt}
            disabled={isGeneratingPrompt}
            variant="outline"
            size="sm"
            className="text-xs bg-transparent"
          >
            {isGeneratingPrompt ? (
              <>
                <Spinner className="mr-1 h-3 w-3" />
                Generating...
              </>
            ) : (
              "Generate"
            )}
          </Button>
        </div>
        {aiPrompt && (
          <p className="text-sm text-muted-foreground bg-background p-3 rounded border border-border max-h-24 overflow-y-auto">
            {aiPrompt}
          </p>
        )}
        {!aiPrompt && (
          <p className="text-xs text-muted-foreground">
            Click "Generate" to create an AI-enhanced prompt for better image generation
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isLoading || roomTypes.length === 0}
        className="w-full bg-primary text-white hover:bg-primary-dark disabled:opacity-50"
      >
        {isLoading ? "Generating..." : "Generate Your Own!"}
      </Button>
    </form>
  )
}

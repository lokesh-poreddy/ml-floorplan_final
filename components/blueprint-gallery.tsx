"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Eye, Trash2 } from "lucide-react"

interface Blueprint {
  id: string
  projectName: string
  buildingType: string
  style: string
  squareFootage: string | number
  createdAt: string
  thumbnail?: string
}

interface BlueprintGalleryProps {
  blueprints?: Blueprint[]
  onDelete?: (id: string) => void
  onView?: (id: string) => void
  onDownload?: (id: string) => void
}

export function BlueprintGallery({ blueprints = [], onDelete, onView, onDownload }: BlueprintGalleryProps) {
  const [selectedBlueprint, setSelectedBlueprint] = useState<string | null>(null)

  const handleView = (id: string) => {
    setSelectedBlueprint(id)
    onView?.(id)
  }

  const handleDelete = (id: string) => {
    setSelectedBlueprint(null)
    onDelete?.(id)
  }

  const handleDownload = (id: string) => {
    onDownload?.(id)
  }

  if (blueprints.length === 0) {
    return (
      <div className="w-full py-12 text-center">
        <div className="bg-card border border-border rounded-lg p-8">
          <h3 className="text-xl font-semibold text-foreground mb-2">No Blueprints Yet</h3>
          <p className="text-muted-foreground mb-6">Generate your first blueprint to see it displayed here</p>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Create Blueprint</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Your Blueprints</h2>
        <Badge variant="secondary" className="text-base px-3 py-1">
          {blueprints.length} Blueprint{blueprints.length !== 1 ? "s" : ""}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blueprints.map((blueprint) => (
          <Card
            key={blueprint.id}
            className={`overflow-hidden transition-all duration-200 cursor-pointer hover:shadow-lg ${
              selectedBlueprint === blueprint.id ? "ring-2 ring-primary" : ""
            }`}
            onClick={() => handleView(blueprint.id)}
          >
            {/* Blueprint Thumbnail */}
            <div className="w-full h-48 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center relative overflow-hidden">
              {blueprint.thumbnail ? (
                <img
                  src={blueprint.thumbnail || "/placeholder.svg"}
                  alt={blueprint.projectName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary/40 mb-2">📐</div>
                  <p className="text-sm text-muted-foreground">Blueprint Preview</p>
                </div>
              )}
            </div>

            {/* Blueprint Info */}
            <div className="p-4 space-y-3">
              <div>
                <h3 className="font-semibold text-foreground text-lg truncate">{blueprint.projectName}</h3>
                <p className="text-sm text-muted-foreground">{blueprint.createdAt}</p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-xs">
                  {blueprint.buildingType}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {blueprint.style}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {blueprint.squareFootage} sqft
                </Badge>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 gap-2 bg-transparent"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleView(blueprint.id)
                  }}
                >
                  <Eye className="w-4 h-4" />
                  View
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 gap-2 bg-transparent"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDownload(blueprint.id)
                  }}
                >
                  <Download className="w-4 h-4" />
                  Download
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="gap-2 text-destructive hover:text-destructive bg-transparent"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDelete(blueprint.id)
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

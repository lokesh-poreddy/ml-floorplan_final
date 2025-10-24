"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, Share2, Edit2 } from "lucide-react"

interface BlueprintResultsProps {
  projectName: string
  buildingType: string
  squareFootage: string | number
  floors: string
  style: string
  features?: string | string[]
  budget: string
  timeline: string
  additionalNotes: string
  onEdit?: () => void
  onDownload?: () => void
  onShare?: () => void
}

export function BlueprintResults({
  projectName,
  buildingType,
  squareFootage,
  floors,
  style,
  features,
  budget,
  timeline,
  additionalNotes,
  onEdit,
  onDownload,
  onShare,
}: BlueprintResultsProps) {
  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">{projectName}</h2>
          <p className="text-muted-foreground mt-1">Blueprint Generated Successfully</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2 bg-transparent" onClick={onEdit}>
            <Edit2 className="w-4 h-4" />
            Edit
          </Button>
          <Button variant="outline" size="sm" className="gap-2 bg-transparent" onClick={onShare}>
            <Share2 className="w-4 h-4" />
            Share
          </Button>
          <Button
            size="sm"
            className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={onDownload}
          >
            <Download className="w-4 h-4" />
            Download
          </Button>
        </div>
      </div>

      {/* Blueprint Preview */}
      <Card className="w-full h-96 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center border-2 border-dashed border-border">
        <div className="text-center">
          <div className="text-6xl mb-4">📐</div>
          <p className="text-lg font-semibold text-foreground mb-2">Blueprint Preview</p>
          <p className="text-sm text-muted-foreground">High-resolution blueprint will be generated</p>
        </div>
      </Card>

      {/* Project Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column */}
        <Card className="p-6 space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Project Details</h3>

          <div className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Building Type</p>
              <p className="text-foreground capitalize">{buildingType}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground font-medium">Square Footage</p>
              <p className="text-foreground">
                {typeof squareFootage === "number"
                  ? squareFootage.toLocaleString()
                  : (() => {
                      const parsed = Number(squareFootage)
                      return Number.isFinite(parsed) ? parsed.toLocaleString() : squareFootage || "—"
                    })()}
                &nbsp;sqft
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground font-medium">Number of Floors</p>
              <p className="text-foreground">{floors}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground font-medium">Architectural Style</p>
              <p className="text-foreground capitalize">{style}</p>
            </div>
          </div>
        </Card>

        {/* Right Column */}
        <Card className="p-6 space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Project Scope</h3>

          <div className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Budget Range</p>
              <p className="text-foreground capitalize">{budget}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground font-medium">Timeline</p>
              <p className="text-foreground">{timeline}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground font-medium">Key Features</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {(() => {
                  const featureList: string[] =
                    typeof features === "string"
                      ? features.trim()
                        ? features.split(",").map((f) => f.trim()).filter(Boolean)
                        : []
                      : Array.isArray(features)
                      ? features.map((f) => f.trim()).filter(Boolean)
                      : []

                  return featureList.length > 0 ? (
                    featureList.map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-muted-foreground">No features specified</p>
                  )
                })()}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Additional Notes */}
      {additionalNotes && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-3">Additional Notes</h3>
          <p className="text-foreground whitespace-pre-wrap">{additionalNotes}</p>
        </Card>
      )}

      {/* Export Options */}
      <Card className="p-6 bg-card border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4">Export Options</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Download PDF
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Download PNG
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Download SVG
          </Button>
        </div>
      </Card>
    </div>
  )
}

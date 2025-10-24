"use client"

import Image from "next/image"
import { Download, Copy, Check } from "lucide-react"
import { useState } from "react"

interface ResultsGalleryProps {
  results: any[]
}

export function ResultsGallery({ results }: ResultsGalleryProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = (url: string, id: string) => {
    navigator.clipboard.writeText(url)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleDownload = (url: string, filename: string) => {
    const link = document.createElement("a")
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold">Generated Blueprints</h3>

      <div className="grid gap-6">
        {results.map((result, idx) => (
          <div key={idx} className="bg-background border border-border rounded-lg overflow-hidden card-shadow">
            {result.image_url && (
              <div className="relative w-full h-96 bg-secondary">
                <Image
                  src={result.image_url || "/placeholder.svg"}
                  alt="Generated blueprint"
                  fill
                  className="object-contain p-4"
                  unoptimized
                />
              </div>
            )}

            <div className="p-4 border-t border-border">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-sm text-foreground/60">
                    Model: <span className="font-semibold">{result.model}</span>
                  </p>
                  {result.revised_prompt && (
                    <p className="text-sm text-foreground/60 mt-1">
                      Prompt: <span className="font-semibold">{result.revised_prompt.substring(0, 50)}...</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleCopy(result.image_url, `result-${idx}`)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-secondary transition-colors"
                >
                  {copiedId === `result-${idx}` ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Link
                    </>
                  )}
                </button>
                <button
                  onClick={() => handleDownload(result.image_url, `blueprint-${idx}.png`)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

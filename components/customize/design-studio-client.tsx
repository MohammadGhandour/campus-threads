"use client"

import { RefreshCw, RotateCw, Sparkles, Wand2, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Slider } from "../ui/slider";

interface DesignStudioClientProps {
  products: Product[]
  initialProduct: Product
}

export default function DesignStudioClient({ products, initialProduct }: DesignStudioClientProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product>(initialProduct)
  const [selectedColor, setSelectedColor] = useState(initialProduct.colors[0])
  const [selectedSize, setSelectedSize] = useState(initialProduct.sizes[0])

  const [prompt, setPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)

  const [scale, setScale] = useState(50)
  const [rotation, setRotation] = useState(0)
  const [position, setPosition] = useState({ x: 50, y: 40 })

  useEffect(() => {
    setSelectedColor(selectedProduct.colors[0])
    setSelectedSize(selectedProduct.sizes[0])
  }, [selectedProduct])

  const addItem = () => { } // TODO: Implement add to cart logic, e.g. API call to add designed product to user's cart
  const saveDesign = () => { } // TODO: Implement design saving logic, e.g. API call to save design to user's account
  const user = null // TODO: Replace with actual user state from auth context/store

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a design prompt")
      return
    }

    setIsGenerating(true)
    setGeneratedImage(null)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setGeneratedImage("/placeholder-design.png")
      toast.success("Design generated successfully!")
    } catch (error) {
      toast.error("Failed to generate design. Please try again.")
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSaveDesign = () => {
    if (!generatedImage || !selectedProduct) {
      toast.error('Generate a design first')
      return
    }

    // Simulate saving design
    saveDesign()
    toast.success('Design saved to your account!')
  };

  const handleUseSuggestion = (suggestion: string) => {
    setPrompt(suggestion)
  }

  const resetDesign = () => {
    setScale(50)
    setRotation(0)
    setPosition({ x: 50, y: 40 })
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Preview Panel */}
      <div className="order-2 lg:order-1">
        <div className="sticky top-24">
          <div
            className="relative aspect-square overflow-hidden rounded-2xl bg-card"
            style={{ backgroundColor: selectedColor?.hex || '#f5f5f5' }}
          >
            {/* Product Base */}
            {selectedProduct && (
              <Image
                src={selectedProduct.images[0]}
                alt={selectedProduct.name}
                fill
                className="object-cover mix-blend-multiply opacity-30"
              />
            )}

            {/* Design Overlay */}
            {generatedImage && (
              <div
                className="absolute"
                style={{
                  left: `${position.x}%`,
                  top: `${position.y}%`,
                  transform: `translate(-50%, -50%) scale(${scale / 50}) rotate(${rotation}deg)`,
                  width: '40%',
                  height: '40%',
                }}
              >
                <Image src={generatedImage} alt="Generated design" fill className="object-contain" />
              </div>
            )}

            {/* Generation Loading State */}
            {isGenerating && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
                <div className="relative">
                  <Sparkles className="size-12 animate-pulse text-primary" />
                  <div className="absolute inset-0 animate-spin">
                    <Sparkles className="size-12 text-primary/30" />
                  </div>
                </div>
                <p className="mt-4 text-lg font-medium">Generating your design...</p>
                <p className="text-sm text-muted-foreground">This may take a few seconds</p>
              </div>
            )}

            {/* Empty State */}
            {!generatedImage && !isGenerating && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <div className="rounded-full bg-secondary p-4">
                  <Wand2 className="size-8 text-muted-foreground" />
                </div>
                <p className="mt-4 text-lg font-medium">Your design will appear here</p>
                <p className="text-sm bg-secondary/50 py-1.5 px-4 rounded-2xl">
                  Describe your idea and click Generate
                </p>
              </div>
            )}
          </div>

          {/* Design Controls */}
          {generatedImage && (
            <div className="mt-6 space-y-4 rounded-xl bg-card p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Adjust Design</h3>
                <Button variant="ghost" size="sm" onClick={resetDesign}>
                  <RefreshCw className="mr-2 size-4" />
                  Reset
                </Button>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <Label className="flex items-center gap-2">
                      <ZoomIn className="size-4" />
                      Scale
                    </Label>
                    <span className="text-muted-foreground">{scale}%</span>
                  </div>
                  <Slider
                    value={[scale]}
                    onValueChange={([value]) => setScale(value)}
                    min={20}
                    max={100}
                    step={1}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <Label className="flex items-center gap-2">
                      <RotateCw className="size-4" />
                      Rotation
                    </Label>
                    <span className="text-muted-foreground">{rotation}°</span>
                  </div>
                  <Slider
                    value={[rotation]}
                    onValueChange={([value]) => setRotation(value)}
                    min={-180}
                    max={180}
                    step={5}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm">Horizontal</Label>
                    <Slider
                      value={[position.x]}
                      onValueChange={([value]) => setPosition({ ...position, x: value })}
                      min={10}
                      max={90}
                      step={1}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm">Vertical</Label>
                    <Slider
                      value={[position.y]}
                      onValueChange={([value]) => setPosition({ ...position, y: value })}
                      min={10}
                      max={90}
                      step={1}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

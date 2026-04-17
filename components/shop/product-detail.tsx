"use client"

import { cn, formatCurrency } from "@/lib/utils"
import { Check, Minus, Plus, RefreshCw, Sparkles, Truck } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Button } from "../ui/button"

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product: {
  images,
  name,
  category,
  basePrice,
  isCustomizable,
  description,
  id,
  colors,
  sizes,
  materials,
  careInstructions
} }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(colors[0])
  const [selectedSize, setSelectedSize] = useState(sizes[0])
  const [quantity, setQuantity] = useState(1)

  const handleAddToCart = () => { }; // TODO: Implement add to cart logic, e.g. API call to add product with selected options to user's cart

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      {/* Image Gallery */}
      <div className="space-y-4">
        <div className="product-card-image">
          <Image src={images[selectedImage]} alt={name} fill className="object-cover" priority />
        </div>
        {images.length > 1 && (
          <div className="flex gap-3">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={cn(
                  "relative h-20 w-20 overflow-hidden rounded-lg bg-secondary",
                  selectedImage === index && "ring-2 ring-primary ring-offset-2"
                )}
              >
                <Image src={image} alt={`${name} view ${index + 1}`} fill className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-col">
        {/* Breadcrumb */}
        <nav className="mb-4 flex items-center gap-2 text-sm text-muted-foreground" aria-label="Breadcrumb">
          <Link href="/shop" className="hover:underline">Shop</Link>
          <span>/</span>
          <Link
            href={`/shop?category=${category}`}
            className="text-primary capitalize hover:text-foreground"
          >
            {category}
          </Link>
        </nav>

        <h1 className="text-3xl font-bold tracking-tight">{name}</h1>

        <div className="mt-4 flex items-baseline gap-4">
          <span className="text-3xl font-bold">{formatCurrency(basePrice)}</span>
          {isCustomizable && (
            <span className="text-sm text-muted-foreground">
              +$15 for custom design
            </span>
          )}
        </div>

        <p className="mt-4 text-muted-foreground">{description}</p>

        {/* Customizable Badge */}
        {isCustomizable && (
          <Link
            href={`/customize?product=${id}`}
            className="mt-6 customize-link"
          >
            <div className="flex size-10 items-center justify-center rounded-full bg-primary">
              <Sparkles className="size-5 text-primary-foreground animate-rock" />
            </div>
            <div className="flex-1">
              <p className="font-medium">Create Your Own Design</p>
              <p className="text-sm text-muted-foreground">
                Use AI to generate a custom design for this product
              </p>
            </div>
          </Link>
        )}

        {/* Color Selection */}
        <div className="mt-6">
          <h3 className="text-sm font-medium">
            Color: <span className="text-muted-foreground">{selectedColor.name}</span>
          </h3>
          <div className="mt-3 flex flex-wrap gap-3">
            {colors.map(({ name, hex }) => {
              const isSelected = name === selectedColor.name
              return (
                <button
                  key={name}
                  onClick={() => setSelectedColor({ name, hex })}
                  className={cn(
                    "relative size-10 rounded-full border-2",
                    isSelected ? "border-primary" : "border-transparent"
                  )}
                  title={name}
                >
                  <span className="absolute inset-1 rounded-full" style={{ backgroundColor: hex }} />
                  {isSelected && (
                    <Check
                      className={cn(
                        "absolute inset-0 m-auto size-4",
                        ["#ffffff", "#f5f5dc", "#f5f5f0"].includes(hex) ? "text-primary" : "text-white"
                      )}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Size Selection */}
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium">Size</h3>
            <button className="text-sm text-primary hover:underline">
              Size Guide
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.map((size) => {
              const isSelected = size === selectedSize
              return (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "size-button",
                    isSelected ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"
                  )}
                >
                  {size}
                </button>
              )
            })}
          </div>
        </div>

        {/* Quantity */}
        <div className="mt-6">
          <h3 className="text-sm font-medium">Quantity</h3>
          <div className="mt-3 flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              <Minus className="size-4" />
              <span className="sr-only">Decrease quantity</span>
            </Button>
            <span className="w-12 text-center text-lg font-medium">{quantity}</span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setQuantity(quantity + 1)}
            >
              <Plus className="size-4" />
              <span className="sr-only">Increase quantity</span>
            </Button>
          </div>
        </div>

        {/* Add to Cart */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" className="flex-1" onClick={handleAddToCart}>
            Add to Cart - ${(basePrice * quantity).toFixed(2)}
          </Button>
        </div>

        {/* Product Info */}
        <div className="mt-8 space-y-4 border-t border-border pt-8">
          <div className="flex items-start gap-3">
            <Truck className="mt-0.5 h-5 w-5 text-muted-foreground" />
            <div>
              <p className="font-medium">Free shipping over $50</p>
              <p className="text-sm text-muted-foreground">
                Standard delivery in 5-7 business days
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <RefreshCw className="mt-0.5 h-5 w-5 text-muted-foreground" />
            <div>
              <p className="font-medium">Easy returns</p>
              <p className="text-sm text-muted-foreground">
                30-day return policy for unworn items
              </p>
            </div>
          </div>
        </div>

        {/* Materials & Care */}
        <div className="mt-8 space-y-4 border-t border-border pt-8">
          <div>
            <h3 className="text-sm font-medium">Materials</h3>
            <p className="mt-1 text-sm text-muted-foreground">{materials}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium">Care Instructions</h3>
            <p className="mt-1 text-sm text-muted-foreground">{careInstructions}</p>
          </div>
        </div>

      </div>
    </div>
  )
};
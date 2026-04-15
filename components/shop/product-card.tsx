"use client"

import Link from "next/link"
import Image from "next/image"
import { Sparkles } from "lucide-react"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product: { slug, images, name, isCustomizable, colors, description, basePrice, sizes } }: ProductCardProps) {
  return (
    <Link
      href={`/shop/${slug}`}
      className="group block overflow-hidden rounded-xl bg-card transition-shadow hover:shadow-lg hover:shadow-primary/20"
    >
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <Image
          src={images[0]}
          alt={name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {isCustomizable && (
          <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
            <Sparkles className="h-3 w-3" />
            Customizable
          </div>
        )}
        {/* Color options preview */}
        {colors.length > 1 && (
          <div className="absolute bottom-2 left-2 flex gap-1">
            {colors.slice(0, 4).map((color) => (
              <div
                key={color.name}
                className="h-4 w-4 rounded-full border border-white/50 shadow-sm"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
            {colors.length > 4 && (
              <div className="flex h-4 w-4 items-center justify-center rounded-full bg-white/80 text-[10px] font-medium shadow-sm">
                +{colors.length - 4}
              </div>
            )}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-medium text-foreground group-hover:text-primary transition-colors duration-300">
          {name}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
          {description}
        </p>
        <div className="mt-2 flex items-baseline justify-between">
          <span className="text-lg font-semibold">${basePrice}</span>
          <span className="text-xs text-muted-foreground">
            {sizes.length > 1 ? `${sizes.length} sizes` : sizes[0]}
          </span>
        </div>
      </div>
    </Link>
  )
}

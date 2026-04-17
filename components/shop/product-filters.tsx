"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { Button } from "../ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { CATEGORIES } from "@/constants";
import { id } from "zod/locales";
import { cn } from "@/lib/utils";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";

const COLORS = [
  { name: "Black", hex: "#1a1a1a" },
  { name: "White", hex: "#ffffff" },
  { name: "Navy", hex: "#1e3a5f" },
  { name: "Gray", hex: "#9ca3af" },
  { name: "Red", hex: "#dc2626" },
]

const SIZES = ["XS", "S", "M", "L", "XL", "2XL"]

const PRICE_RANGES = [
  { label: "Under $25", min: 0, max: 25 },
  { label: "$25 - $50", min: 25, max: 50 },
  { label: "$50 - $75", min: 50, max: 75 },
  { label: "Over $75", min: 75, max: undefined },
]

const allCategories = [
  { id: "all", name: "All Products", description: null },
  ...CATEGORIES
];

export default function ProductFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const createQueryString = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString())

      Object.entries(updates).forEach(([key, value]) => {
        if (value === null) {
          params.delete(key)
        } else {
          params.set(key, value)
        }
      })

      return params.toString()
    },
    [searchParams]
  )

  const updateFilters = useCallback(
    (updates: Record<string, string | null>) => {
      router.push(`${pathname}?${createQueryString(updates)}`, { scroll: false })
    },
    [router, pathname, createQueryString]
  )

  const currentCategory = searchParams.get('category')
  const currentCustomizable = searchParams.get('customizable') === 'true'

  const clearFilters = () => {
    router.push(pathname, { scroll: false })
  }

  const hasFilters = searchParams.toString() !== ''

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filters</h2>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear all
          </Button>
        )}
      </div>

      <Accordion type="multiple" defaultValue={["category"]} className="w-full">

        {/* CATEGORY */}
        <AccordionItem value="category">
          <AccordionTrigger className="text-sm font-medium">Category</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2 pt-1">
              {allCategories.map(({ id, name }) => {
                const isActive = (id === "all" && !currentCategory) || currentCategory === id;
                return (
                  <Button
                    key={id}
                    variant={isActive ? "secondary" : "ghost"}
                    size="sm"
                    className="w-full justify-start"
                    onClick={() => updateFilters({ category: id === "all" ? null : id })}
                  >
                    {name}
                  </Button>
                )
              })}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* PRICE */}
        <AccordionItem value="price">
          <AccordionTrigger className="text-sm font-medium">Price</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2 pt-1">
              {PRICE_RANGES.map(({ label, min, max }) => {
                const isActive = (min === 0 || searchParams.get('minPrice') === String(min)) &&
                  (max === undefined || searchParams.get('maxPrice') === String(max));
                return (
                  <Button
                    key={label}
                    variant={isActive ? "secondary" : "ghost"}
                    size="sm"
                    className="w-full justify-start"
                    onClick={() =>
                      updateFilters({
                        minPrice: String(min),
                        maxPrice: max ? String(max) : null,
                      })
                    }
                  >
                    {label}
                  </Button>
                )
              })}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* COLOR */}
        <AccordionItem value="color">
          <AccordionTrigger className="text-sm font-medium">Color</AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-5 gap-2 pt-1">
              {COLORS.map(({ name, hex }) => {
                const isActive = searchParams.get('colors')?.toLowerCase() === name.toLowerCase();
                return (
                  <button
                    key={name}
                    className={cn("cursor-pointer flex flex-col items-center gap-1 group p-1 rounded-lg", isActive && "bg-secondary")}
                    onClick={() => updateFilters({ colors: name?.toLowerCase() })}
                  >
                    <div
                      className="size-8 rounded-full border border-border transition-transform group-hover:scale-110"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="text-[10px] text-muted-foreground">{name}</span>
                  </button>
                )
              })}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* SIZE */}
        <AccordionItem value="size">
          <AccordionTrigger className="text-sm font-medium">Size</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-wrap gap-2 pt-1">
              {SIZES.map((size) => {
                const isActive = searchParams.get('sizes')?.toLowerCase() === size.toLowerCase();
                return (
                  <Button
                    key={size}
                    variant={isActive ? "secondary" : "outline"}
                    size="sm"
                    className="h-8 min-w-12"
                    onClick={() => updateFilters({ sizes: size.toLowerCase() })}
                  >
                    {size}
                  </Button>
                )
              })}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Customizable Filter */}
        <AccordionItem value="customizable">
          <AccordionTrigger className="text-sm font-medium">Options</AccordionTrigger>
          <AccordionContent>
            <div className="flex items-center gap-2 pt-1">
              <Checkbox
                id="customizable"
                checked={currentCustomizable}
                onCheckedChange={(checked) =>
                  updateFilters({ customizable: checked ? 'true' : null })
                }
              />
              <Label htmlFor="customizable" className="text-sm">
                Customizable products only
              </Label>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
};
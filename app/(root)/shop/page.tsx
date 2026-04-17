import ProductFilters from "@/components/shop/product-filters";
import ProductGrid from "@/components/shop/product-grid";
import { FiltersSkeleton, ProductGridSkeleton } from "@/components/skeletons";
import { Skeleton } from "@/components/ui/skeleton";
import React, { Suspense } from "react";

export const metadata = {
  title: 'Shop',
  description: 'Browse our collection of hoodies, tees, caps, and accessories.',
}

interface ShopPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function page({ searchParams }: ShopPageProps) {
  const sp = await searchParams;

  return (
    <main className="min-h-dvh flex-1">
      <div className="wrapper py-8">
        {/* Page Header */}
        <div className="mb-8 flex flex-col gap-2">
          <h1 className="section-title">Shop All</h1>
          <p className="text-muted-foreground">Browse our collection of premium apparel and accessories</p>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Filters Sidebar */}
          <aside className="shrink-0 lg:w-64">
            <Suspense fallback={<FiltersSkeleton />}>
              <ProductFilters />
            </Suspense>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <Suspense fallback={(
              <>
                <div className="mb-6 flex items-center justify-between">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-9 w-45" />
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  <ProductGridSkeleton />
                </div>
              </>
            )}>
              <ProductGrid sp={sp} />
            </Suspense>
          </div>
        </div>
      </div>
    </main>
  )
};


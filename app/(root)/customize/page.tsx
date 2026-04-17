import DesignStudio from "@/components/customize/design-studio"
import { Skeleton } from "@/components/ui/skeleton"
import { Metadata } from "next"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: 'Design Studio',
  description: 'Create custom AI-generated designs for your apparel',
}

interface CustomizePageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function page({ searchParams }: CustomizePageProps) {
  const params = await searchParams
  const productId = params.product as string | undefined

  return (
    <main className="min-h-dvh flex-1 bg-secondary/30">
      <div className="wrapper py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Design Studio</h1>
          <p className="mt-2 text-muted-foreground">
            Create unique designs with AI and customize your perfect apparel
          </p>
        </div>

        <Suspense fallback={<StudioSkeleton />}>
          <DesignStudio initialProductId={productId} />
        </Suspense>
      </div>
    </main>
  )
};

function StudioSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Skeleton className="aspect-square rounded-xl" />
      <div className="space-y-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  )
}
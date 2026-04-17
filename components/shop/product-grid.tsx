import { fetchProducts } from "@/lib/actions/products";
import { ProductCard } from "./product-card";
import ProductSort from "./product-sort";

interface ProductGridProps {
  sp: { [key: string]: string | string[] | undefined }
}

export default async function ProductGrid({ sp }: ProductGridProps) {
  const parsed = parseSearchParams(sp);
  const products = await fetchProducts(parsed);

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {products.length} {products.length === 1 ? 'product' : 'products'}
        </p>
        <ProductSort />
      </div>
      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-lg font-medium">No products found</p>
          <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  )
};

function parseSearchParams(sp: ProductGridProps['sp']) {
  return {
    category: sp.category as string | undefined,
    sort: (sp.sort as SortOption) || 'newest',
    minPrice: sp.minPrice ? Number(sp.minPrice) : undefined,
    maxPrice: sp.maxPrice ? Number(sp.maxPrice) : undefined,
    colors: typeof sp.colors === 'string' ? [sp.colors] : sp.colors as string[] | undefined,
    sizes: typeof sp.sizes === 'string' ? [sp.sizes] : sp.sizes as string[] | undefined,
    customizable: sp.customizable === 'true',
  }
}
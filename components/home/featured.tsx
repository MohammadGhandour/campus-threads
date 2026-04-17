import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "../shop/product-card";
import { getFeaturedProducts } from "@/lib/actions/products";
import { Suspense } from "react";
import { ProductGridSkeleton } from "../skeletons";

async function FeaturedProducts() {
  const featuredProducts = await getFeaturedProducts();
  return (
    <>
      {featuredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </>
  );
}

export default function Featured() {
  return (
    <section className="py-16 sm:py-20">
      <div className="wrapper">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="section-title">Featured Products</h2>
            <p className="mt-4 text-muted-foreground">Our most popular items</p>
          </div>
          <Button asChild variant="ghost" className="hidden gap-2 sm:flex">
            <Link href="/shop">
              View All
              <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Suspense fallback={<ProductGridSkeleton count={4} />}>
            <FeaturedProducts />
          </Suspense>
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Button asChild variant="outline" className="gap-2">
            <Link href="/shop">
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
};

import { ProductCard } from "@/components/shop/product-card";
import ProductDetail from "@/components/shop/product-detail";
import { getProductBySlug, getRelatedProducts } from "@/lib/actions/products";
import type { Metadata } from "next";
import { PRODUCTS } from "@/lib/data/products";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

function NotFoundBlock() {
  return (
    <main className="min-h-dvh flex-1">
      <div className="wrapper py-8 pt-32 flex flex-col items-center justify-center text-center">
        <h1 className="section-title">Product not found</h1>
        <p className="mt-2 text-muted-foreground">The product you’re looking for doesn’t exist or may have been removed.</p>

        <Button asChild className="mt-6 w-full max-w-48">
          <Link href="/shop">
            Browse Products
          </Link>
        </Button>
      </div>
    </main>
  );
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) return {
    title: 'Product Not Found',
    description: 'The product you are looking for does not exist.',
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images.map((img) => ({ url: img.src })),
    },
  }
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }))
}

export default async function page({ params }: ProductPageProps) {
  const { slug } = await params

  const product = await getProductBySlug(slug)

  if (!product) return NotFoundBlock();

  const relatedProducts = await getRelatedProducts(product.category, slug)

  return (
    <main className="min-h-dvh flex-1">
      <div className="wrapper py-8">
        <ProductDetail product={product} />

        {/* Related Products */}
        {!!relatedProducts && relatedProducts.length > 0 && (
          <section className="mt-16 border-t border-border pt-12">
            <h2 className="text-2xl font-bold tracking-tight">You Might Also Like</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
};
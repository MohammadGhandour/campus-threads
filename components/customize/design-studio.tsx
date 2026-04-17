import { getCustomizableProducts, getProductById } from "@/lib/actions/products";
import DesignStudioClient from "./design-studio-client";

interface DesignStudioProps {
  initialProductId?: string
}

export default async function DesignStudio({ initialProductId }: DesignStudioProps) {
  const products = await getCustomizableProducts()
  const initialProduct = initialProductId
    ? await getProductById(initialProductId) ?? products[0]
    : products[0]

  return <DesignStudioClient products={products} initialProduct={initialProduct} />
}
import { CATEGORIES } from "@/constants";
import { getCategoryImage } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export default function ShopByCategory() {
  return (
    <section className="py-16 sm:py-20">
      <div className="wrapper">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Shop by Category</h2>
          <p className="mt-4 text-muted-foreground">Find your perfect fit</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => {
            const { id, name, description } = cat;
            const image = getCategoryImage(id);
            return (
              <Link
                key={id}
                href={`/shop?category=${id}`}
                className="group relative overflow-hidden rounded-2xl bg-secondary transition-shadow hover:shadow-lg hover:shadow-primary/20"
              >
                <div className="aspect-4/5 w-full">
                  <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-bold">{name}</h3>
                    <p className="mt-1 text-sm text-white/80">{description}</p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
};
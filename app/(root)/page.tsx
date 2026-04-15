import Belt from "@/components/home/belt";
import CreateYourOwnDesign from "@/components/home/create-your-own-design";
import Featured from "@/components/home/featured";
import Hero from "@/components/home/hero";
import Newsletter from "@/components/home/newsletter";
import ShopByCategory from "@/components/home/shop-by-category";
import { Footer } from "@/components/layout/footer";


export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <Hero />
        <Belt />
        <ShopByCategory />
        <CreateYourOwnDesign />
        <Featured />
        <Newsletter />
      </main>

      <Footer />
    </div>
  )
}
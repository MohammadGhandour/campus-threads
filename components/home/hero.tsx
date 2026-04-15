import { ArrowRight, Sparkles } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { bag, blackHoodie, cap, tshirt } from "@/constants/images";
export default function Hero() {
  return (
    <section className="hero">
      <div className="wrapper py-20 sm:py-28 lg:py-36">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <LeftHero />
          <RightHero />
        </div>
      </div>
    </section>
  )
};

function LeftHero() {
  return (
    <div className="text-center lg:text-left">
      <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
        <Sparkles size={16} />
        AI-Powered Design Studio
      </span>
      <h1 className="mt-6 tagline">
        Wear Your <span className="text-primary">Creativity</span>
      </h1>
      <p className="mt-6 text-pretty text-lg text-muted-foreground sm:text-xl">
        Design custom apparel with AI-powered tools. From hoodies to caps,
        create unique pieces that express your individual style.
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
        <Button asChild size="lg" className="gap-2">
          <Link href="/customize">
            <Sparkles size={20} />
            Start Designing
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="gap-2">
          <Link href="/shop">
            Browse Collection
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  )
};

function RightHero() {
  return (
    <div className="relative">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-4">
          <ImageCard alt={IMAGES[0].alt} image={IMAGES[0].image} />
          <ImageCard alt={IMAGES[1].alt} image={IMAGES[1].image} />
        </div>
        <div className="space-y-4 mt-8">
          <ImageCard alt={IMAGES[2].alt} image={IMAGES[2].image} />
          <ImageCard alt={IMAGES[3].alt} image={IMAGES[3].image} />
        </div>
      </div>
    </div>
  )
}

function ImageCard({ alt, image }: { alt: string, image: StaticImageData }) {
  return (
    <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary">
      <Image
        src={image}
        alt={alt}
        fill
        className="object-cover"
        priority
      />
    </div>
  )
}

const IMAGES = [
  { alt: "Black hoodie", image: blackHoodie },
  { alt: "Dad hat", image: cap },
  { alt: "White t-shirt", image: tshirt },
  { alt: "Canvas tote", image: bag },
]
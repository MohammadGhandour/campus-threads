import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import Image from "next/image";
import { customizedTshirt } from "@/constants/images";

const STEPS = [
  "Choose your product",
  "Describe your design idea",
  "Preview and customize",
  "Order your unique creation",
]

export default function CreateYourOwnDesign() {

  return (
    <section className="bg-primary py-16 sm:py-20">
      <div className="wrapper">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="text-primary-foreground">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Create Your Own Design
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80">
              Use our AI-powered design studio to create unique, personalized apparel.
              Just describe your vision and watch it come to life.
            </p>
            <ul className="mt-6 space-y-3">
              {STEPS.map((step, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-foreground/20">
                    <span className="text-sm font-bold">{index + 1}</span>
                  </div>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="mt-8 gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <Link href="/customize">
                <Sparkles className="h-5 w-5" />
                Try Design Studio
              </Link>
            </Button>
          </div>
          <div className="relative hidden lg:block">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-primary-foreground/10">
              <Image
                src={customizedTshirt}
                alt="Custom hoodie design"
                fill
                className="object-cover opacity-90"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
};
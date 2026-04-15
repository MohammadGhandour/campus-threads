"use client"

import { Button } from "../ui/button";
import { Input } from "../ui/input";

export default function Newsletter() {
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="border-t border-border bg-card py-16 sm:py-20">
      <div className="wrapper text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Stay in the Loop
        </h2>
        <p className="mt-4 text-muted-foreground">
          Subscribe for exclusive drops, design tips, and special offers.
        </p>
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Input
            type="email"
            placeholder="Enter your email"
            className="sm:w-72"
          />
          <Button type="submit" size="lg">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  )
};
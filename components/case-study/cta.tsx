"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

interface CaseStudyCTAProps {
  data: {
    heading: string
    description: string
    primaryButton: string
    secondaryButton: string
  }
}

export function CaseStudyCTA({ data }: CaseStudyCTAProps) {
  return (
    <section className="w-full py-24 px-4 bg-primary text-white">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance animate-fade-in-up">{data.heading}</h2>
        <p
          className="text-xl text-white/90 mb-12 text-pretty leading-relaxed animate-fade-in-up"
          style={{ animationDelay: "100ms" }}
        >
          {data.description}
        </p>
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
          style={{ animationDelay: "200ms" }}
        >
          <Link href="/#contact">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
              {data.primaryButton}
            </Button>
          </Link>
          <Link href="/#portfolio">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
              {data.secondaryButton}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, Clock } from "lucide-react"
import Link from "next/link"

interface CaseStudyHeroProps {
  data: {
    title: string
    client: string
    category: string
    duration: string
    year: string
    hero: {
      tagline: string
      headline: string
      description: string
      image: string
    }
  }
}

export function CaseStudyHero({ data }: CaseStudyHeroProps) {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-primary">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={data.hero.image || "/placeholder.svg?height=1080&width=1920"}
          alt={data.title}
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/80 to-primary" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-24">
        {/* Back Button */}
        <Link href="/#portfolio">
          <Button variant="ghost" className="mb-8 text-white hover:bg-white/10 animate-fade-in">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Portfolio
          </Button>
        </Link>

        <div className="max-w-4xl mx-auto text-center">
          {/* Tagline */}
          <div className="mb-6 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            <span className="inline-block px-4 py-2 bg-accent/20 border border-accent rounded-full text-accent text-sm font-semibold tracking-wider">
              {data.hero.tagline}
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance animate-fade-in-up"
            style={{ animationDelay: "200ms" }}
          >
            {data.hero.headline}
          </h1>

          {/* Description */}
          <p
            className="text-xl text-white/90 mb-12 text-pretty leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "300ms" }}
          >
            {data.hero.description}
          </p>

          {/* Meta Information */}
          <div
            className="flex flex-wrap items-center justify-center gap-8 text-white/80 animate-fade-in-up"
            style={{ animationDelay: "400ms" }}
          >
            <div className="flex items-center gap-2">
              <span className="font-semibold">Client:</span>
              <span>{data.client}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">Category:</span>
              <span>{data.category}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{data.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{data.year}</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  )
}

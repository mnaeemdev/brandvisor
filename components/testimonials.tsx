"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteContent } from "@/config/site-content"

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { testimonials } = siteContent

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.items.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.items.length) % testimonials.items.length)
  }

  // Auto-play
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-24 px-4 bg-muted relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-64 h-64 border-2 border-primary rounded-full" />
        <div className="absolute bottom-10 right-10 w-96 h-96 border-2 border-secondary rounded-full" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">{testimonials.badge}</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">{testimonials.heading}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{testimonials.subheading}</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12 bg-card shadow-xl border-2 relative h-96 flex flex-col justify-between">
            <Quote className="w-16 h-16 text-accent/20 absolute top-8 left-8" />

            <div className="relative z-10 flex-1 flex flex-col justify-center">
              <div className="mb-8">
                <p className="text-xl md:text-2xl text-foreground leading-relaxed text-pretty italic line-clamp-4">
                  "{testimonials.items[currentIndex].quote}"
                </p>
              </div>

              <div className="flex items-center gap-4">
                <img
                  src={`/professional-business-headshot-.jpg?height=80&width=80&query=professional business headshot ${testimonials.items[currentIndex].role}`}
                  alt={testimonials.items[currentIndex].author}
                  className="w-16 h-16 rounded-full object-cover border-2 border-secondary"
                />
                <div>
                  <div className="font-bold text-lg text-foreground">{testimonials.items[currentIndex].author}</div>
                  <div className="text-muted-foreground">
                    {testimonials.items[currentIndex].role} at {testimonials.items[currentIndex].company}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="rounded-full hover:bg-secondary hover:text-white hover:border-secondary transition-all bg-transparent"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex gap-2">
              {testimonials.items.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? "bg-secondary w-8" : "bg-border hover:bg-secondary/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="rounded-full hover:bg-secondary hover:text-white hover:border-secondary transition-all bg-transparent"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

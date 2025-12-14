"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const testimonials = [
    {
      quote:
        "Brandvisor transformed our brand identity completely. Their creative approach and attention to detail helped us stand out in a crowded market. Highly recommend!",
      author: "Sarah Johnson",
      role: "CEO, TechStart Inc",
      image: "/professional-woman-ceo.png",
    },
    {
      quote:
        "Working with Brandvisor was a game-changer for our business. They delivered exceptional results and exceeded all our expectations. True professionals!",
      author: "Michael Chen",
      role: "Marketing Director, Growth Labs",
      image: "/professional-marketing-director.png",
    },
    {
      quote:
        "The team at Brandvisor is simply amazing. They took the time to understand our vision and brought it to life in ways we never imagined possible.",
      author: "Emily Rodriguez",
      role: "Founder, Creative Studio",
      image: "/professional-woman-founder.png",
    },
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section ref={sectionRef} className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl md:text-5xl font-bold text-foreground mb-4">
            What Our <span className="text-secondary">Clients Say</span>
          </h2>
          <p className="text-sm md:text-lg text-muted-foreground leading-relaxed">
            Don't just take our word for it - hear from the brands we've helped transform.
          </p>
        </div>

        {/* Testimonial Slider */}
        <div
          className={`max-w-4xl mx-auto transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Card className="border-2 shadow-xl">
            <CardContent className="p-6 md:p-12 relative">
              <Quote className="w-8 h-8 md:w-12 md:h-12 text-secondary/20 absolute top-6 left-6 md:top-8 md:left-8" />

              <div className="relative z-10">
                <p className="text-base md:text-2xl text-foreground leading-relaxed mb-6 md:mb-8 text-center font-medium">
                  "{testimonials[currentIndex].quote}"
                </p>

                <div className="flex items-center justify-center gap-4">
                  <img
                    src={testimonials[currentIndex].image || "/placeholder.svg"}
                    alt={testimonials[currentIndex].author}
                    className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <div className="font-bold text-foreground text-sm md:text-lg">
                      {testimonials[currentIndex].author}
                    </div>
                    <div className="text-muted-foreground text-xs md:text-base">{testimonials[currentIndex].role}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button variant="outline" size="icon" onClick={prevTestimonial} className="rounded-full bg-transparent">
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? "bg-primary w-8" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>

            <Button variant="outline" size="icon" onClick={nextTestimonial} className="rounded-full bg-transparent">
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

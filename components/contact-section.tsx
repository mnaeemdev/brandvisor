"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone } from "lucide-react"

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    alert("Thank you for your message! We will get back to you soon.")
  }

  return (
    <section id="contact" ref={sectionRef} className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 px-4 sm:px-0">
            Let's <span className="text-secondary">Connect</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed px-4 sm:px-0">
            Let's discuss how we can help you achieve your business goals with strategic marketing solutions that
            deliver results.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card
            className={`border-2 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <CardContent className="p-4 sm:p-6 lg:p-8">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground mb-4 sm:mb-6">
                Send us a message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 lg:space-y-6">
                <div>
                  <label htmlFor="name" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                    Name
                  </label>
                  <Input id="name" placeholder="Your name" required className="h-9 sm:h-10 lg:h-11 text-sm" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    required
                    className="h-9 sm:h-10 lg:h-11 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                    Company
                  </label>
                  <Input id="company" placeholder="Your company name" className="h-9 sm:h-10 lg:h-11 text-sm" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your project..."
                    rows={4}
                    className="sm:rows-5 text-sm"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent/90 text-white h-10 sm:h-11 lg:h-12 text-sm sm:text-base"
                >
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          <div
            className={`space-y-4 sm:space-y-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="p-4 sm:p-5 lg:p-6 flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-primary" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-foreground mb-1 text-xs sm:text-sm lg:text-base">Email</h4>
                  <a
                    href="mailto:info@askbrandvisor.com"
                    className="text-xs sm:text-sm lg:text-base text-muted-foreground hover:text-primary transition-colors break-all"
                  >
                    info@askbrandvisor.com
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="p-4 sm:p-5 lg:p-6 flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1 text-xs sm:text-sm lg:text-base">Phone</h4>
                  <a
                    href="tel:+923270558778"
                    className="text-xs sm:text-sm lg:text-base text-muted-foreground hover:text-secondary transition-colors"
                  >
                    +92 327 0558778
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Image */}
            <div className="relative aspect-video rounded-xl sm:rounded-2xl overflow-hidden shadow-xl mt-6 sm:mt-8">
              <img
                src="/modern-office-workspace-with-marketing-team.jpg"
                alt="Brandvisor Office"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

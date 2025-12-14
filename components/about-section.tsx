"use client"

import { useEffect, useRef, useState } from "react"
import { Target, Eye, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function AboutSection() {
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

  const items = [
    {
      icon: Target,
      title: "Mission",
      description:
        "To transform businesses into Brands by infusing magic and enchantment into every aspect of branding. We believe in the power of storytelling to captivate audiences, foster emotional connections, and inspire action.",
    },
    {
      icon: Eye,
      title: "Vision",
      description:
        "To be the premier destination for brands seeking innovative solutions, creative excellence, and unparalleled customer service. We aspire to be recognized as industry leaders, setting new standards for branding excellence.",
    },
    {
      icon: Heart,
      title: "Values",
      description:
        "Creativity, Integrity, Collaboration, Excellence, and Impact. We embrace these core values in everything we do, constantly pushing boundaries to deliver innovative solutions that captivate and inspire.",
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/modern-corporate-office-space-collaboration-team-w.jpg"
          alt="About Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/95" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-xl md:text-3xl lg:text-4xl font-bold mb-4">
            About <span className="gradient-text">Brandvisor</span>
          </h2>
          <p className="text-xs md:text-sm lg:text-base text-muted-foreground leading-relaxed">
            A leading Brand Marketing Agency dedicated to helping businesses elevate their brand presence and make a
            lasting impact in the market. With a passion for creativity and a commitment to excellence, we specialize in
            crafting captivating brand narratives.
          </p>
        </div>

        {/* Mission, Vision, Values Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, index) => {
            const Icon = item.icon
            return (
              <Card
                key={item.title}
                className={`border-2 hover:border-primary transition-all duration-500 hover:shadow-xl hover:shadow-primary/20 backdrop-blur-sm bg-card/80 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-violet rounded-lg flex items-center justify-center mb-6 shadow-lg shadow-primary/30">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-base md:text-lg lg:text-xl font-bold text-foreground mb-4">{item.title}</h3>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

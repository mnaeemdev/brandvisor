"use client"

import { useEffect, useRef, useState } from "react"
import { Lightbulb, Shield, Users, Award, Zap, Rocket } from "lucide-react"

export function ValuesSection() {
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

  const values = [
    {
      icon: Lightbulb,
      title: "Creativity",
      description:
        "We embrace creativity as the cornerstone of our work, constantly pushing the boundaries to deliver innovative solutions that captivate and inspire.",
    },
    {
      icon: Shield,
      title: "Integrity",
      description:
        "We uphold the highest standards of integrity and professionalism in everything we do, earning the trust and respect of our clients and partners.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description:
        "We believe in the power of collaboration and teamwork, working closely with our clients to achieve shared goals and deliver exceptional results.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "We are committed to excellence in all aspects of our work, from design and strategy to execution and customer service, striving for continuous improvement.",
    },
    {
      icon: Zap,
      title: "Impact",
      description:
        "We are driven by the desire to make a positive impact in the world, helping businesses thrive, communities prosper, and dreams come to life.",
    },
    {
      icon: Rocket,
      title: "Innovation",
      description:
        "We pioneer cutting-edge solutions and embrace emerging technologies, staying ahead of trends to deliver forward-thinking strategies that propel brands into the future.",
    },
  ]

  return (
    <section id="values" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/abstract-geometric-patterns-purple-cyan-orange-dig.jpg"
          alt="Values Background"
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
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 px-4 sm:px-0">
            Our Core <span className="gradient-text">Values</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed px-4 sm:px-0">
            The principles that guide everything we do and define who we are as a brand marketing agency.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <div
                key={value.title}
                className={`group transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative p-5 sm:p-6 rounded-xl bg-gradient-to-br from-card/90 to-card/70 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 h-full border-2 border-transparent hover:border-primary backdrop-blur-sm">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-violet rounded-lg flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-primary/40 transition-all">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-foreground mb-2 sm:mb-3 group-hover:text-primary transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">{value.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

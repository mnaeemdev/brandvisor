"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, Target, Award, Globe, Users, Zap } from "lucide-react"

interface CaseStudyResultsProps {
  data: {
    heading: string
    description: string
    metrics: Array<{
      value: string
      label: string
      icon: string
    }>
    testimonial: {
      quote: string
      author: string
      role: string
      image: string
    }
  }
}

const iconMap = {
  TrendingUp,
  Target,
  Award,
  Globe,
  Users,
  Zap,
}

export function CaseStudyResults({ data }: CaseStudyResultsProps) {
  return (
    <section className="w-full py-24 px-4 bg-primary text-white">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{data.heading}</h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">{data.description}</p>
        </div>

        {/* Metrics Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {data.metrics.map((metric, index) => {
            const Icon = iconMap[metric.icon as keyof typeof iconMap]
            return (
              <Card
                key={index}
                className="p-8 bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/15 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Icon className="w-8 h-8 text-accent mb-4" />
                <div className="text-5xl font-bold mb-2">{metric.value}</div>
                <div className="text-white/80">{metric.label}</div>
              </Card>
            )
          })}
        </div>

        {/* Testimonial */}
        <Card className="p-12 bg-white/10 border-white/20 backdrop-blur-sm animate-fade-in-up">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <img
              src={data.testimonial.image || "/placeholder.svg?height=120&width=120"}
              alt={data.testimonial.author}
              className="w-24 h-24 rounded-full object-cover"
            />
            <div className="flex-1 text-center md:text-left">
              <p className="text-xl italic mb-6 leading-relaxed">"{data.testimonial.quote}"</p>
              <div>
                <div className="font-bold text-lg">{data.testimonial.author}</div>
                <div className="text-white/80">{data.testimonial.role}</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}

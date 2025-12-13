"use client"

import { Card } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

interface CaseStudySolutionProps {
  data: {
    heading: string
    content: string
    strategies: Array<{
      title: string
      description: string
      deliverables: string[]
    }>
  }
}

export function CaseStudySolution({ data }: CaseStudySolutionProps) {
  return (
    <section className="w-full py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{data.heading}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">{data.content}</p>
        </div>

        {/* Strategies Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {data.strategies.map((strategy, index) => (
            <Card
              key={index}
              className="p-8 hover:shadow-xl transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{strategy.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{strategy.description}</p>
                </div>
              </div>

              <div className="pl-16">
                <h4 className="text-sm font-semibold text-foreground mb-3">Deliverables:</h4>
                <ul className="space-y-2">
                  {strategy.deliverables.map((deliverable, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

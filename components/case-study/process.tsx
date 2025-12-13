"use client"

import { Card } from "@/components/ui/card"

interface CaseStudyProcessProps {
  data: {
    heading: string
    steps: Array<{
      phase: string
      title: string
      duration: string
      activities: string[]
    }>
  }
}

export function CaseStudyProcess({ data }: CaseStudyProcessProps) {
  return (
    <section className="w-full py-24 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">{data.heading}</h2>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-secondary/30 -translate-x-1/2" />

          <div className="space-y-12">
            {data.steps.map((step, index) => (
              <div
                key={index}
                className={`flex flex-col lg:flex-row gap-8 items-center animate-fade-in-up ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Content Card */}
                <div className="flex-1">
                  <Card className="p-8 hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="text-5xl font-bold text-secondary/20">{step.phase}</div>
                      <div>
                        <h3 className="text-2xl font-bold text-foreground">{step.title}</h3>
                        <p className="text-sm text-muted-foreground">{step.duration}</p>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {step.activities.map((activity, i) => (
                        <li key={i} className="flex items-center gap-2 text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>

                {/* Phase Circle */}
                <div className="hidden lg:flex w-16 h-16 rounded-full bg-secondary border-4 border-background items-center justify-center flex-shrink-0 z-10">
                  <span className="text-white font-bold">{step.phase}</span>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden lg:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

"use client"

import { Card } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"

interface CaseStudyChallengeProps {
  data: {
    heading: string
    content: string
    keyPoints: string[]
  }
}

export function CaseStudyChallenge({ data }: CaseStudyChallengeProps) {
  return (
    <section className="w-full py-24 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Heading & Content */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 mb-6">
              <AlertCircle className="w-6 h-6 text-accent" />
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">{data.heading}</h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">{data.content}</p>
          </div>

          {/* Right Column - Key Points */}
          <Card className="p-8 bg-secondary/10 border-secondary animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            <h3 className="text-xl font-bold text-foreground mb-6">Key Challenges</h3>
            <ul className="space-y-4">
              {data.keyPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <span className="text-muted-foreground leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  )
}

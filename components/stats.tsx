"use client"

import { TrendingUp, Users, Award, Target } from "lucide-react"
import { siteContent } from "@/config/site-content"

const iconMap = {
  Users,
  Award,
  Target,
  TrendingUp,
}

const colorMap = {
  Users: "text-secondary",
  Award: "text-accent",
  Target: "text-primary",
  TrendingUp: "text-secondary",
}

export function Stats() {
  const { stats } = siteContent

  return (
    <section className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => {
            const Icon = iconMap[stat.icon as keyof typeof iconMap]
            const colorClass = colorMap[stat.icon as keyof typeof colorMap]
            return (
              <div
                key={index}
                className="text-center space-y-4 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm">
                  <Icon className={`w-8 h-8 ${colorClass}`} />
                </div>
                <div className="text-4xl md:text-5xl font-bold animate-count-up">{stat.value}</div>
                <div className="text-white/80 text-sm md:text-base font-medium">{stat.label}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

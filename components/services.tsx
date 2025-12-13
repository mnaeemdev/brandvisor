"use client"

import { Card } from "@/components/ui/card"
import { Palette, Megaphone, TrendingUp } from "lucide-react"
import { siteContent } from "@/config/site-content"

const iconMap = {
  Palette,
  Megaphone,
  TrendingUp,
}

export function Services() {
  const { services } = siteContent

  const serviceColors = ["bg-primary", "bg-secondary", "bg-accent"]

  const serviceImages = [
    "/brand-identity-design-creative-workspace-with-logo.jpg",
    "/digital-advertising-campaign-strategy-team-meeting.jpg",
    "/marketing-solutions-data-analytics-growth-charts-o.jpg",
  ]

  return (
    <section id="services" className="py-24 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">{services.badge}</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">{services.heading}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            {services.subheading}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 justify-items-center">
          {services.items.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap]
            const colorClass = serviceColors[index % serviceColors.length]
            return (
              <Card
                key={index}
                className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 hover:border-secondary animate-fade-in-up w-full max-w-md"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={serviceImages[index] || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  <div className={`absolute top-6 left-6 ${colorClass} text-white p-4 rounded-xl shadow-lg`}>
                    <Icon className="w-8 h-8" />
                  </div>
                </div>

                <div className="p-8 bg-card h-80 flex flex-col">
                  <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-secondary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 text-pretty leading-relaxed line-clamp-2">
                    {service.description}
                  </p>
                  <ul className="space-y-3 flex-1 overflow-auto">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3 group/item">
                        <div
                          className={`mt-1.5 w-1.5 h-1.5 rounded-full ${colorClass} flex-shrink-0 group-hover/item:scale-150 transition-transform`}
                        />
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

import { Card } from "@/components/ui/card"
import { Lightbulb, Shield, Users, Award, Target } from "lucide-react"
import { siteContent } from "@/config/site-content"

const iconMap = {
  Lightbulb,
  Shield,
  Users,
  Award,
  Target,
}

export function Values() {
  const { values } = siteContent

  const valueImages = [
    "/creative-innovation-lightbulb-brainstorming-sessio.jpg",
    "/integrity-trust-handshake-professional-business.jpg",
    "/collaboration-team-working-together-diverse-group.jpg",
    "/excellence-award-trophy-achievement-success.jpg",
    "/results-oriented-target-goals-achievement-metrics.jpg",
  ]

  return (
    <section id="values" className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">{values.heading}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">{values.subheading}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {values.items.map((value, index) => {
            const Icon = iconMap[value.icon as keyof typeof iconMap]
            return (
              <Card
                key={index}
                className="group overflow-hidden hover:shadow-lg transition-all hover:scale-105 border-2 hover:border-secondary"
              >
                <div className="relative overflow-hidden h-48 md:h-56">
                  <img
                    src={valueImages[index] || "/placeholder.svg"}
                    alt={value.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 bg-secondary/90 text-white p-3 rounded-lg">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm text-pretty">{value.description}</p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

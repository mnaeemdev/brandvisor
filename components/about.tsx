import { Card } from "@/components/ui/card"
import { Target, Eye } from "lucide-react"
import { siteContent } from "@/config/site-content"

export function About() {
  const { about } = siteContent

  return (
    <section id="about" className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">{about.heading}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">{about.subheading}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          <Card className="p-8 border-2 hover:border-secondary transition-colors">
            <div className="flex items-start gap-4">
              <div className="bg-secondary text-white p-3 rounded-lg">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{about.mission.title}</h3>
                <p className="text-muted-foreground text-pretty">{about.mission.description}</p>
              </div>
            </div>
          </Card>

          <Card className="p-8 border-2 hover:border-primary transition-colors">
            <div className="flex items-start gap-4">
              <div className="bg-primary text-white p-3 rounded-lg">
                <Eye className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{about.vision.title}</h3>
                <p className="text-muted-foreground text-pretty">{about.vision.description}</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="bg-muted p-8 md:p-12 rounded-2xl">
          <p className="text-lg text-center text-foreground max-w-4xl mx-auto text-pretty">{about.closingStatement}</p>
        </div>
      </div>
    </section>
  )
}

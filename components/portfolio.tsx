"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { ArrowUpRight } from "lucide-react"
import { CaseStudyModal } from "@/components/case-study-modal"

export function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null)

  const projects = [
    {
      id: "techflow-rebranding",
      title: "TechFlow Rebranding",
      category: "Brand Identity",
      description: "Complete brand transformation for a leading tech company",
      image: "/modern-tech-company-brand-identity-design-with-col.jpg",
      results: "+150% Brand Recognition",
    },
    {
      id: "ecolife-campaign",
      title: "EcoLife Campaign",
      category: "Digital Marketing",
      description: "Sustainable lifestyle brand awareness campaign",
      image: "/sustainable-eco-friendly-marketing-campaign-nature.jpg",
      results: "2M+ Impressions",
    },
    {
      id: "financehub-launch",
      title: "FinanceHub Launch",
      category: "Product Launch",
      description: "Multi-channel launch strategy for fintech startup",
      image: "/fintech-app-launch-marketing-professional-dashboar.jpg",
      results: "50K Users in 30 Days",
    },
    {
      id: "fashionforward",
      title: "FashionForward",
      category: "Social Media",
      description: "Influencer-driven social media transformation",
      image: "/fashion-brand-social-media-marketing-stylish-influ.jpg",
      results: "+300% Engagement",
    },
  ]

  return (
    <>
      <section id="portfolio" className="py-24 px-4 bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="text-sm font-semibold text-accent uppercase tracking-wider">Our Work</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Success Stories That Inspire
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Discover how we've helped brands break through the noise and achieve remarkable results
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 justify-items-center">
            {projects.map((project, index) => (
              <button key={index} onClick={() => setSelectedProject(project.id)} className="text-left w-full max-w-xl">
                <Card
                  className="group overflow-hidden border-2 hover:border-secondary transition-all duration-300 hover:shadow-2xl animate-fade-in-up cursor-pointer"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="relative overflow-hidden h-80">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      <div className="text-sm font-semibold text-accent mb-2">{project.category}</div>
                      <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                    </div>
                    <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-0 group-hover:scale-100">
                      <ArrowUpRight className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div className="p-6 bg-card h-44">
                    <p className="text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-secondary">{project.results}</span>
                      <span className="text-sm text-muted-foreground group-hover:text-secondary transition-colors">
                        View Case Study →
                      </span>
                    </div>
                  </div>
                </Card>
              </button>
            ))}
          </div>
        </div>
      </section>

      <CaseStudyModal
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        projectId={selectedProject || ""}
      />
    </>
  )
}

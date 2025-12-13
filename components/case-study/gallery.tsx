"use client"

import { Card } from "@/components/ui/card"

interface CaseStudyGalleryProps {
  data: {
    heading: string
    images: Array<{
      url: string
      caption: string
    }>
  }
}

export function CaseStudyGallery({ data }: CaseStudyGalleryProps) {
  return (
    <section className="w-full py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">{data.heading}</h2>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {data.images.map((image, index) => (
            <Card
              key={index}
              className="overflow-hidden group animate-fade-in-up hover:shadow-xl transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={image.url || "/placeholder.svg?height=600&width=800"}
                  alt={image.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6 bg-card">
                <p className="text-muted-foreground text-center">{image.caption}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

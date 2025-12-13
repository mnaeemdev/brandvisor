"use client"

export function Clients() {
  const clients = [
    "Tech Innovators Inc",
    "Global Brands Co",
    "Digital Solutions",
    "Future Dynamics",
    "Creative Studios",
    "Market Leaders",
    "Enterprise Systems",
    "Innovation Labs",
  ]

  return (
    <section className="py-16 bg-background border-y border-border overflow-hidden">
      <div className="container mx-auto px-4 mb-8">
        <p className="text-center text-sm font-semibold text-muted-foreground tracking-wide uppercase">
          Trusted by Industry Leaders
        </p>
      </div>

      {/* Infinite scroll animation */}
      <div className="relative">
        <div className="flex animate-scroll-left">
          {[...clients, ...clients, ...clients].map((client, index) => (
            <div
              key={index}
              className="flex-shrink-0 mx-8 text-2xl font-bold text-muted-foreground/40 hover:text-foreground transition-colors whitespace-nowrap"
            >
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

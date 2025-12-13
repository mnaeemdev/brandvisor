"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Volume2, VolumeX } from "lucide-react"
import { siteContent } from "@/config/site-content"
import { useState } from "react"

export function Hero() {
  const { hero } = siteContent
  const [isMuted, setIsMuted] = useState(true)

  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center justify-center pt-20 px-4 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <video autoPlay loop muted={isMuted} playsInline className="w-full h-full object-cover">
          <source
            src="/placeholder.mp4?height=1080&width=1920&query=professional marketing team collaboration workspace digital strategy"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-secondary/70" />
      </div>

      <button
        onClick={() => setIsMuted(!isMuted)}
        className="absolute top-24 right-6 z-20 bg-white/10 backdrop-blur-sm border border-white/20 text-white p-3 rounded-full hover:bg-white/20 transition-all"
        aria-label={isMuted ? "Unmute video" : "Mute video"}
      >
        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>

      {/* Animated elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-slow animation-delay-2000" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl space-y-6 md:space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white border border-white/20 animate-slide-in">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="text-xs md:text-sm font-medium tracking-wide">{hero.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] text-balance animate-fade-in-up animation-delay-200">
            {hero.headline}{" "}
            <span className="text-accent relative inline-block">
              {hero.headlineHighlight}
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 10C50 3 100 1 150 3C200 5 250 8 298 10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="animate-draw-line"
                />
              </svg>
            </span>
          </h1>

          <p className="text-base md:text-lg lg:text-xl text-white/95 max-w-3xl leading-relaxed text-pretty animate-fade-in-up animation-delay-400">
            {hero.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-2 md:pt-4 animate-fade-in-up animation-delay-600">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white text-base md:text-lg px-6 md:px-8 py-5 md:py-6 group shadow-2xl shadow-accent/30 hover:shadow-accent/50 transition-all"
              onClick={scrollToContact}
            >
              {hero.primaryButton}
              <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 text-base md:text-lg px-6 md:px-8 py-5 md:py-6 group"
              onClick={() => {
                const element = document.getElementById("portfolio")
                if (element) element.scrollIntoView({ behavior: "smooth" })
              }}
            >
              <Play className="mr-2 w-4 h-4 md:w-5 md:h-5 group-hover:scale-110 transition-transform" />
              {hero.secondaryButton}
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center gap-6 md:gap-8 pt-6 md:pt-8 text-white/90 animate-fade-in-up animation-delay-800">
            {hero.stats.map((stat, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="text-2xl md:text-3xl font-bold text-accent">{stat.value}</div>
                <div className="text-xs md:text-sm whitespace-pre-line">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/70 rounded-full animate-scroll-down" />
        </div>
      </div>
    </section>
  )
}

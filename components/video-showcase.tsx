"use client"

import { useEffect, useRef, useState } from "react"
import { Play, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function VideoShowcase() {
  const [isVisible, setIsVisible] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const videos = [
    {
      image: "/professional-marketing-team-brainstorming-creative.jpg",
      title: "Brand Strategy in Action",
      description: "See how we craft compelling brand narratives",
    },
    {
      image: "/successful-advertising-campaign-with-creative-visu.jpg",
      title: "Campaign Success Stories",
      description: "Results that speak for themselves",
    },
    {
      image: "/digital-marketing-dashboard.png",
      title: "Data-Driven Marketing",
      description: "Strategic insights that drive growth",
    },
    {
      image: "/creative-content-production-studio.jpg",
      title: "Content Creation Excellence",
      description: "Engaging content that captivates audiences",
    },
    {
      image: "/social-media-marketing-success.jpg",
      title: "Social Media Mastery",
      description: "Building communities and engagement",
    },
  ]

  const allVideos = [...videos, ...videos]

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -520, behavior: "smooth" })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 520, behavior: "smooth" })
    }
  }

  return (
    <section
      id="video-showcase"
      ref={sectionRef}
      className="py-24 bg-gradient-to-br from-primary via-violet to-secondary text-white relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div
          className={`text-center max-w-4xl mx-auto mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 px-4 sm:px-0">
            See Our Work in <span className="text-accent">Action</span>
          </h2>
          <p className="text-sm sm:text-base text-white/90 mb-6 sm:mb-8 leading-relaxed px-4 sm:px-0">
            Discover how we've helped brands transform their presence and achieve remarkable results through strategic
            marketing and creative excellence.
          </p>
        </div>

        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={scrollLeft}
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm rounded-full w-12 h-12"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={scrollRight}
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm rounded-full w-12 h-12"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>

          <div
            ref={scrollContainerRef}
            className="relative overflow-x-auto scroll-smooth pb-4 scroll-container -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            <div
              className={`flex gap-4 sm:gap-6 ${isPaused ? "" : "animate-scroll"}`}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {allVideos.map((video, index) => (
                <div
                  key={index}
                  className={`flex-shrink-0 w-[85vw] sm:w-[450px] md:w-[500px] transition-all duration-700 ${
                    isVisible ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ transitionDelay: `${(index % videos.length) * 100}ms` }}
                >
                  <div className="relative aspect-video rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer shadow-2xl transform hover:scale-105 transition-all duration-500">
                    <img
                      src={video.image || "/placeholder.svg"}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-accent/40 transition-all duration-300">
                        <Play className="w-6 h-6 sm:w-8 sm:h-8 text-white ml-0.5 sm:ml-1" fill="white" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                      <h3 className="text-base sm:text-lg font-bold mb-1">{video.title}</h3>
                      <p className="text-[10px] sm:text-xs text-white/80">{video.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
        
        .scroll-container::-webkit-scrollbar {
          height: 8px;
        }
        .scroll-container::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .scroll-container::-webkit-scrollbar-thumb {
          background: rgba(255, 165, 0, 0.6);
          border-radius: 10px;
        }
        .scroll-container::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 165, 0, 0.8);
        }
      `}</style>
    </section>
  )
}

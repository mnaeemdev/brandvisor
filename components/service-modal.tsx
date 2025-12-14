"use client"

import type React from "react"

import { X } from "lucide-react"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"

interface ServiceDetail {
  subtitle: string
  content: string
}

interface Service {
  id: string
  icon: React.ComponentType<{ className?: string }>
  title: string
  shortDescription: string
  details: ServiceDetail[]
}

interface ServiceModalProps {
  service: Service | undefined
  onClose: () => void
}

export function ServiceModal({ service, onClose }: ServiceModalProps) {
  useEffect(() => {
    if (service) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [service])

  if (!service) return null

  const Icon = service.icon

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 md:p-4 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-xl md:rounded-2xl max-w-2xl w-full max-h-[85vh] md:max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-300 [&::-webkit-scrollbar]:w-2 md:[&::-webkit-scrollbar]:w-3 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-track]:rounded-r-xl md:[&::-webkit-scrollbar-track]:rounded-r-2xl [&::-webkit-scrollbar-thumb]:bg-accent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-gray-100 hover:[&::-webkit-scrollbar-thumb]:bg-accent/80">
        {/* Header */}
        <div className="sticky top-0 bg-primary text-white p-3 md:p-6 flex items-center justify-between z-10">
          <div className="flex items-center gap-2 md:gap-4">
            <div className="w-8 h-8 md:w-12 md:h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Icon className="w-4 h-4 md:w-6 md:h-6" />
            </div>
            <h2 className="text-base md:text-2xl lg:text-3xl font-bold">{service.title}</h2>
          </div>
          <button onClick={onClose} className="p-1.5 md:p-2 hover:bg-white/10 rounded-lg transition-colors">
            <X className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 md:p-6 lg:p-8">
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground mb-4 md:mb-8 leading-relaxed">
            {service.shortDescription}
          </p>

          {/* Details */}
          <div className="space-y-3 md:space-y-6">
            {service.details.map((detail, index) => (
              <div
                key={index}
                className="border-l-3 md:border-l-4 border-secondary pl-3 md:pl-6 py-1.5 md:py-2 hover:bg-muted/30 transition-colors rounded-r"
              >
                <h3 className="text-sm md:text-lg lg:text-xl font-bold text-foreground mb-1 md:mb-2">
                  {detail.subtitle}
                </h3>
                <p className="text-xs md:text-sm lg:text-base text-muted-foreground leading-relaxed">
                  {detail.content}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-4 md:mt-8 pt-3 md:pt-6 border-t">
            <Button onClick={onClose} className="w-full bg-accent hover:bg-accent/90 text-white text-sm md:text-base">
              Get Started with {service.title}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import { useEffect, useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CaseStudyHero } from "@/components/case-study/hero"
import { CaseStudyChallenge } from "@/components/case-study/challenge"
import { CaseStudySolution } from "@/components/case-study/solution"
import { CaseStudyResults } from "@/components/case-study/results"
import { CaseStudyProcess } from "@/components/case-study/process"
import { CaseStudyGallery } from "@/components/case-study/gallery"
import { CaseStudyCTA } from "@/components/case-study/cta"
import { siteContent } from "@/config/site-content"

interface CaseStudyModalProps {
  isOpen: boolean
  onClose: () => void
  projectId: string
}

export function CaseStudyModal({ isOpen, onClose, projectId }: CaseStudyModalProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
      document.body.style.overflow = "hidden"
    } else {
      setIsVisible(false)
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  if (!isOpen) return null

  // Map projectId to case study data
  const caseStudy = siteContent.caseStudies.techflow // Default to techflow for now

  return (
    <div
      className={`fixed inset-0 z-50 flex items-start justify-center transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />

      {/* Modal Content */}
      <div
        className={`relative w-full h-full overflow-y-auto bg-background/95 backdrop-blur-lg transform transition-transform duration-300 ${
          isVisible ? "translate-y-0" : "translate-y-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-50 flex justify-end p-6 bg-background/80 backdrop-blur-md border-b border-white/10">
          <Button
            onClick={onClose}
            variant="outline"
            size="icon"
            className="rounded-full hover:bg-destructive hover:text-white transition-all duration-300 bg-white/10 border-white/20 backdrop-blur-sm"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Case Study Content */}
        <div className="w-full">
          <CaseStudyHero data={caseStudy} />
          <CaseStudyChallenge data={caseStudy.challenge} />
          <CaseStudySolution data={caseStudy.solution} />
          <CaseStudyResults data={caseStudy.results} />
          <CaseStudyProcess data={caseStudy.process} />
          <CaseStudyGallery data={caseStudy.gallery} />
          <CaseStudyCTA data={caseStudy.cta} />
        </div>
      </div>
    </div>
  )
}

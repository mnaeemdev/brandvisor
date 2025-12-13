"use client"

import { useEffect } from "react"
import { CaseStudyHero } from "@/components/case-study/hero"
import { CaseStudyChallenge } from "@/components/case-study/challenge"
import { CaseStudySolution } from "@/components/case-study/solution"
import { CaseStudyResults } from "@/components/case-study/results"
import { CaseStudyProcess } from "@/components/case-study/process"
import { CaseStudyGallery } from "@/components/case-study/gallery"
import { CaseStudyCTA } from "@/components/case-study/cta"
import { siteContent } from "@/config/site-content"

export default function TechFlowCaseStudy() {
  const caseStudy = siteContent.caseStudies.techflow

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  return (
    <main className="min-h-screen w-full">
      <CaseStudyHero data={caseStudy} />
      <CaseStudyChallenge data={caseStudy.challenge} />
      <CaseStudySolution data={caseStudy.solution} />
      <CaseStudyResults data={caseStudy.results} />
      <CaseStudyProcess data={caseStudy.process} />
      <CaseStudyGallery data={caseStudy.gallery} />
      <CaseStudyCTA data={caseStudy.cta} />
    </main>
  )
}

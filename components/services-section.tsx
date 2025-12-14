"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Megaphone, Palette, Globe, ShoppingCart, Search, Paintbrush } from "lucide-react"
import { ServiceModal } from "@/components/service-modal"

export function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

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

  const services = [
    {
      id: "digital-media-marketing",
      icon: Megaphone,
      title: "Digital Media Marketing",
      shortDescription: "Comprehensive social media and advertising solutions to amplify your brand reach.",
      details: [
        {
          subtitle: "Social Media Marketing",
          content:
            "Strategy & Planning, Content Creation (Graphics, Videos, Reels, Animations), Community Management (Comments, DMs, Engagement), Social Media Calendar Development, Paid Campaign Setup & Optimization, Influencer Collaborations, Social Listening & Analytics.",
        },
        {
          subtitle: "Advertisements (Google, Meta, TikTok, Ads)",
          content:
            "Campaign Strategy & Objective Setting, Ad Creative Development (Visuals + Copywriting), Audience Targeting & Segmentation, Retargeting & Remarketing Campaigns, A/B Testing & Optimization, Conversion Tracking & Reporting.",
        },
      ],
    },
    {
      id: "branding-services",
      icon: Palette,
      title: "Branding Services",
      shortDescription: "Complete brand identity development from strategy to visual design and collateral.",
      details: [
        {
          subtitle: "Branding Strategy",
          content:
            "Market Research & Competitor Analysis, Brand Positioning & Voice Development, Core Messaging Framework, Brand Guidelines.",
        },
        {
          subtitle: "Branding Kit",
          content:
            "Logo Design (Primary, Secondary, Icon), Typography & Color Palette, Brand Patterns & Textures, Social Media Templates.",
        },
        {
          subtitle: "Branding Pages & Collateral",
          content:
            "Company Profiles, Brochures, Flyers, Posters, Pitch Decks & Presentations, Stationery (Letterhead, Business Cards, Email Signatures).",
        },
        {
          subtitle: "Merchandise",
          content:
            "Custom Packaging Design, Promotional Items (Mugs, T-Shirts, Bags, Stickers), Office/Store Branding Materials.",
        },
      ],
    },
    {
      id: "web-development",
      icon: Globe,
      title: "Web Development & Digital Assets",
      shortDescription: "Professional website development and custom web solutions for your business.",
      details: [
        {
          subtitle: "Websites",
          content: "Corporate Websites, Portfolio Websites, Blogs & Content Hubs, Custom Web Solutions.",
        },
        {
          subtitle: "WordPress Solutions",
          content:
            "Theme Customization, Plugin Development & Integration, Landing Pages & Funnels, Website Maintenance & Security.",
        },
      ],
    },
    {
      id: "e-commerce",
      icon: ShoppingCart,
      title: "E-Commerce Solutions",
      shortDescription:
        "Build and optimize online stores that drive sales and deliver exceptional shopping experiences.",
      details: [
        {
          subtitle: "E-Commerce Stores",
          content:
            "Shopify Store Setup & Customization, WooCommerce Integration, Magento / OpenCart Stores, Product Page Optimization, Payment Gateway Integration.",
        },
      ],
    },
    {
      id: "seo",
      icon: Search,
      title: "SEO (Search Engine Optimization)",
      shortDescription: "Improve your search engine rankings and drive organic traffic to your website.",
      details: [
        {
          subtitle: "Search Engine Optimization",
          content:
            "Keyword Research & Strategy, On-Page SEO (Meta, Alt, Structure, Content Optimization), Off-Page SEO (Backlinks, PR, Guest Posts), Technical SEO (Site Speed, Indexing, Mobile Optimization), Local SEO (Google My Business, Maps Optimization), SEO Audit & Reporting.",
        },
      ],
    },
    {
      id: "ui-ux-design",
      icon: Paintbrush,
      title: "UI/UX Design",
      shortDescription: "Create intuitive and engaging user experiences that delight your customers.",
      details: [
        {
          subtitle: "User Interface Design",
          content:
            "Wireframing & Prototyping, Visual Design & Style Guides, Interactive UI Components, Responsive Design Systems, Design Handoff & Documentation.",
        },
        {
          subtitle: "User Experience Design",
          content:
            "User Research & Personas, Customer Journey Mapping, Information Architecture, Usability Testing, A/B Testing & Optimization, Accessibility Compliance.",
        },
      ],
    },
  ]

  return (
    <>
      <section id="services" ref={sectionRef} className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/creative-marketing-agency-workspace-colorful-neon-.jpg"
            alt="Services Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-muted/95" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          {/* Section Header */}
          <div
            className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 px-4 sm:px-0">
              Our <span className="gradient-text">Services</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed px-4 sm:px-0">
              Comprehensive solutions to elevate your brand presence and drive measurable results across all marketing
              channels.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card
                  key={service.id}
                  onClick={() => setSelectedService(service.id)}
                  className={`cursor-pointer border-2 hover:border-secondary transition-all duration-500 hover:shadow-2xl hover:shadow-secondary/30 hover:-translate-y-2 group backdrop-blur-sm bg-card/80 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <CardContent className="p-6 sm:p-8">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-secondary to-primary rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:shadow-lg group-hover:shadow-secondary/50 transition-all">
                      <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3 sm:mb-4 group-hover:text-secondary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-3 sm:mb-4">
                      {service.shortDescription}
                    </p>
                    <span className="text-[10px] sm:text-xs font-medium text-accent group-hover:underline">
                      Click to learn more →
                    </span>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Service Modal */}
      <ServiceModal service={services.find((s) => s.id === selectedService)} onClose={() => setSelectedService(null)} />
    </>
  )
}

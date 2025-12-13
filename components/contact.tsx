"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, Globe, AlertCircle, CheckCircle2 } from "lucide-react"
import { siteContent } from "@/config/site-content"

const iconMap = {
  Mail,
  Phone,
  Globe,
}

function sanitizeInput(input: string): string {
  return input.replace(/[<>]/g, "").trim()
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function Contact() {
  const { contact, company } = siteContent
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    honeypot: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [submitCount, setSubmitCount] = useState(0)
  const [lastSubmitTime, setLastSubmitTime] = useState(0)

  const isRateLimited = () => {
    const now = Date.now()
    if (now - lastSubmitTime < 60000 && submitCount >= 3) {
      return true
    }
    if (now - lastSubmitTime >= 60000) {
      setSubmitCount(0)
    }
    return false
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (formData.honeypot) {
      return false
    }

    if (!formData.name || formData.name.length < 2) {
      newErrors.name = contact.form.validation.nameRequired
    }

    if (!formData.email || !isValidEmail(formData.email)) {
      newErrors.email = contact.form.validation.emailInvalid
    }

    if (formData.phone && !/^[\d\s\-+()]+$/.test(formData.phone)) {
      newErrors.phone = contact.form.validation.phoneInvalid
    }

    if (!formData.message || formData.message.length < 10) {
      newErrors.message = contact.form.validation.messageRequired
    }

    if (formData.message.length > 1000) {
      newErrors.message = contact.form.validation.messageTooLong
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (isRateLimited()) {
      setErrors({ submit: contact.form.validation.rateLimited })
      return
    }

    if (!validateForm()) {
      return
    }

    setSubmitStatus("submitting")

    const sanitizedData = {
      name: sanitizeInput(formData.name),
      email: sanitizeInput(formData.email),
      phone: sanitizeInput(formData.phone),
      message: sanitizeInput(formData.message),
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log("[v0] Sanitized form data:", sanitizedData)

      setSubmitStatus("success")
      setSubmitCount((prev) => prev + 1)
      setLastSubmitTime(Date.now())

      setTimeout(() => {
        setFormData({ name: "", email: "", phone: "", message: "", honeypot: "" })
        setSubmitStatus("idle")
      }, 3000)
    } catch (error) {
      setSubmitStatus("error")
      setErrors({ submit: contact.form.validation.error })
    }
  }

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-br from-primary to-secondary">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 text-balance">{contact.heading}</h2>
          <p className="text-lg text-white/90 max-w-3xl mx-auto text-pretty">{contact.subheading}</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12">
            <form onSubmit={handleSubmit} className="mb-8">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                    {contact.form.nameLabel} *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder={contact.form.namePlaceholder}
                    className={errors.name ? "border-red-500" : ""}
                    maxLength={100}
                    required
                  />
                  {errors.name && (
                    <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" /> {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                    {contact.form.emailLabel} *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder={contact.form.emailPlaceholder}
                    className={errors.email ? "border-red-500" : ""}
                    maxLength={100}
                    required
                  />
                  {errors.email && (
                    <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" /> {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                  {contact.form.phoneLabel}
                </label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder={contact.form.phonePlaceholder}
                  className={errors.phone ? "border-red-500" : ""}
                  maxLength={20}
                />
                {errors.phone && (
                  <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" /> {errors.phone}
                  </p>
                )}
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                  {contact.form.messageLabel} *
                </label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder={contact.form.messagePlaceholder}
                  className={errors.message ? "border-red-500" : ""}
                  rows={5}
                  maxLength={1000}
                  required
                />
                <div className="flex justify-between items-center mt-1">
                  <div>
                    {errors.message && (
                      <p className="text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" /> {errors.message}
                      </p>
                    )}
                  </div>
                  <span className="text-sm text-muted-foreground">{formData.message.length}/1000</span>
                </div>
              </div>

              <input
                type="text"
                name="website"
                value={formData.honeypot}
                onChange={(e) => setFormData((prev) => ({ ...prev, honeypot: e.target.value }))}
                style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px" }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {errors.submit && (
                <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700">
                  <AlertCircle className="w-5 h-5" />
                  <span>{errors.submit}</span>
                </div>
              )}

              {submitStatus === "success" && (
                <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-700">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>{contact.form.successMessage}</span>
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full bg-secondary hover:bg-secondary/90 text-white"
                disabled={submitStatus === "submitting" || submitStatus === "success"}
              >
                {submitStatus === "submitting"
                  ? contact.form.submittingButton
                  : submitStatus === "success"
                    ? contact.form.successButton
                    : contact.form.submitButton}
              </Button>
            </form>

            <div className="grid md:grid-cols-3 gap-8">
              {contact.methods.map((method, index) => {
                const Icon = iconMap[method.icon as keyof typeof iconMap]
                const href =
                  method.type === "email"
                    ? `mailto:${company.email}`
                    : method.type === "phone"
                      ? `tel:${company.phone}`
                      : company.website

                return (
                  <a
                    key={index}
                    href={href}
                    target={method.type === "website" ? "_blank" : undefined}
                    rel={method.type === "website" ? "noopener noreferrer" : undefined}
                    className="flex flex-col items-center text-center gap-4 p-6 rounded-lg hover:bg-muted transition-colors group"
                  >
                    <div
                      className={`${
                        index === 0 ? "bg-secondary" : index === 1 ? "bg-accent" : "bg-primary"
                      } text-white p-4 rounded-full group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-2">{method.title}</h3>
                      <p className="text-sm text-muted-foreground break-all">{method.value}</p>
                    </div>
                  </a>
                )
              })}
            </div>

            <div className="mt-12 text-center">
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-white text-lg px-8"
                onClick={() => (window.location.href = `mailto:${company.email}`)}
              >
                {contact.ctaButton}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

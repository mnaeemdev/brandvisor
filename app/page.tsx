import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { Values } from "@/components/values"
import { Contact } from "@/components/contact"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Stats } from "@/components/stats"
import { Portfolio } from "@/components/portfolio"
import { Testimonials } from "@/components/testimonials"
import { Clients } from "@/components/clients"
import { Chatbot } from "@/components/chatbot"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Clients />
      <About />
      <Stats />
      <Services />
      <Portfolio />
      <Values />
      <Testimonials />
      <Contact />
      <Footer />
      <Chatbot />
    </main>
  )
}

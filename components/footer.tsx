import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react"
import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-br from-primary via-violet to-secondary text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-12 relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="text-xl md:text-2xl font-bold mb-4">
              <span className="text-white">BRAND</span>
              <span className="text-accent">VISOR</span>
            </div>
            <p className="text-sm md:text-base text-white/80 leading-relaxed mb-4">
              Your Brand's Advisor. Transform your business into an iconic brand with our creative excellence and
              strategic marketing solutions.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-base md:text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#about" className="text-sm md:text-base text-white/80 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-sm md:text-base text-white/80 hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link href="#values" className="text-sm md:text-base text-white/80 hover:text-white transition-colors">
                  Our Values
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-sm md:text-base text-white/80 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-base md:text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-sm md:text-base text-white/80">Brand Development</li>
              <li className="text-sm md:text-base text-white/80">Advertising Strategies</li>
              <li className="text-sm md:text-base text-white/80">Marketing Solutions</li>
              <li className="text-sm md:text-base text-white/80">SEO & PPC</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-base md:text-lg mb-4">Contact</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:info@askbrandvisor.com"
                  className="text-sm md:text-base text-white/80 hover:text-white transition-colors"
                >
                  info@askbrandvisor.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+923270558778"
                  className="text-sm md:text-base text-white/80 hover:text-white transition-colors"
                >
                  +92 327 0558778
                </a>
              </li>
              <li className="text-sm md:text-base text-white/80">askbrandvisor.com</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 pt-8 text-center text-white/60 text-sm">
          <p>© {currentYear} Brandvisor. All rights reserved. Designed with magic and passion.</p>
        </div>
      </div>
    </footer>
  )
}

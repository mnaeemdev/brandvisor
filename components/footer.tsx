import { siteContent } from "@/config/site-content"

export function Footer() {
  const { company, footer } = siteContent

  return (
    <footer className="bg-primary text-white py-8 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold mb-2">{company.name}</div>
            <p className="text-white/80 text-sm">{company.tagline}</p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-white/80 text-sm">
              © {new Date().getFullYear()} {footer.copyright}
            </p>
            <p className="text-white/60 text-xs mt-1">{footer.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

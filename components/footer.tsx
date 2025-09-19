import Link from "next/link"
import { GlobeAltIcon } from "@heroicons/react/24/outline"

const footerLinks = {
  destinations: [
    { name: "Ranchi", href: "/destinations/ranchi" },
    { name: "Jamshedpur", href: "/destinations/jamshedpur" },
    { name: "Deoghar", href: "/destinations/deoghar" },
    { name: "Hazaribagh", href: "/destinations/hazaribagh" },
  ],
  services: [
    { name: "Itinerary Planner", href: "/itinerary" },
    { name: "Tribal Marketplace", href: "/marketplace" },
    { name: "Bookings", href: "/bookings" },
    { name: "Travel Guide", href: "/guide" },
  ],
  support: [
    { name: "Help Center", href: "/help" },
    { name: "Contact Us", href: "/contact" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <GlobeAltIcon className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold text-primary">Jharkhand Tourism</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Discover the natural beauty and rich tribal culture of Jharkhand. Your gateway to authentic experiences in
              the heart of India.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Popular Destinations</h3>
            <ul className="space-y-2">
              {footerLinks.destinations.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Jharkhand Tourism. All rights reserved. | Government of Jharkhand</p>
        </div>
      </div>
    </footer>
  )
}

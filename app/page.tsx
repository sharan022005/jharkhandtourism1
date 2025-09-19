import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  MapIcon,
  CalendarIcon,
  ShoppingBagIcon,
  UserGroupIcon,
  BuildingOfficeIcon,
  ChartBarIcon,
  DocumentCheckIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline"
import Link from "next/link"

const touristFeatures = [
  {
    icon: MapIcon,
    title: "Explore Destinations",
    description: "Discover hidden gems and popular attractions with interactive 2D maps",
    href: "/destinations",
  },
  {
    icon: CalendarIcon,
    title: "AI Itinerary Planner",
    description: "Multilingual AI-powered trip planning with local insights",
    href: "/itinerary",
  },
  {
    icon: ShoppingBagIcon,
    title: "Tribal Marketplace",
    description: "Authentic handicrafts and eco-friendly products from local artisans",
    href: "/marketplace",
  },
]

const governmentFeatures = [
  {
    icon: ChartBarIcon,
    title: "Analytics Dashboard",
    description: "Monitor tourism statistics, bookings, and revenue metrics",
    href: "/admin/analytics",
  },
  {
    icon: DocumentCheckIcon,
    title: "Provider Management",
    description: "Verify and manage tourism service providers and licenses",
    href: "/admin/providers",
  },
  {
    icon: MapIcon,
    title: "Transport Monitoring",
    description: "Real-time transport tracking and route management",
    href: "/admin/transport",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold text-balance mb-6">
              Welcome to <span className="text-primary">Jharkhand Tourism</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty mb-8">
              Experience the natural beauty, rich tribal culture, and authentic heritage of Jharkhand. Plan your perfect
              journey with AI-powered tools and discover verified local experiences.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Tourist Portal */}
            <Card className="relative overflow-hidden hover:shadow-2xl transition-all duration-300 group border-2 hover:border-primary/50">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
              <CardContent className="relative p-8">
                <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6 mx-auto group-hover:bg-primary/20 transition-colors">
                  <UserGroupIcon className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-center mb-4">Tourist Portal</h2>
                <p className="text-muted-foreground text-center mb-8">
                  Plan your perfect journey, explore destinations with interactive maps, and discover authentic tribal
                  crafts
                </p>

                <div className="space-y-4 mb-8">
                  {touristFeatures.map((feature) => {
                    const Icon = feature.icon
                    return (
                      <div key={feature.title} className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm">{feature.title}</h3>
                          <p className="text-xs text-muted-foreground">{feature.description}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <Button size="lg" className="w-full group" asChild>
                  <Link href="/destinations">
                    Enter Tourist Portal
                    <ArrowRightIcon className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Government Portal */}
            <Card className="relative overflow-hidden hover:shadow-2xl transition-all duration-300 group border-2 hover:border-secondary/50">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-primary/5" />
              <CardContent className="relative p-8">
                <div className="flex items-center justify-center w-16 h-16 bg-secondary/10 rounded-full mb-6 mx-auto group-hover:bg-secondary/20 transition-colors">
                  <BuildingOfficeIcon className="h-8 w-8 text-secondary" />
                </div>
                <h2 className="text-2xl font-bold text-center mb-4">Government Portal</h2>
                <p className="text-muted-foreground text-center mb-8">
                  Manage tourism services, monitor real-time transport, and track industry performance
                </p>

                <div className="space-y-4 mb-8">
                  {governmentFeatures.map((feature) => {
                    const Icon = feature.icon
                    return (
                      <div key={feature.title} className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon className="h-4 w-4 text-secondary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm">{feature.title}</h3>
                          <p className="text-xs text-muted-foreground">{feature.description}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <Button size="lg" variant="secondary" className="w-full group" asChild>
                  <Link href="/admin">
                    Enter Government Portal
                    <ArrowRightIcon className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-sm text-muted-foreground">Tourist Destinations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">200+</div>
              <div className="text-sm text-muted-foreground">Verified Providers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">15+</div>
              <div className="text-sm text-muted-foreground">Districts Covered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">1000+</div>
              <div className="text-sm text-muted-foreground">Happy Visitors</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations Preview */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Discover Jharkhand</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From pristine waterfalls to rich tribal heritage, explore what makes Jharkhand special with our
              interactive maps and AI-powered planning
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src="/betla-national-park-wildlife-sanctuary-with-tigers.jpg"
                  alt="Betla National Park"
                  className="w-full h-48 object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">Betla National Park</h3>
                <p className="text-muted-foreground mb-4">
                  Wildlife sanctuary with tigers, elephants, and diverse flora
                </p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/destination/betla">Explore on Map</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src="/hundru-falls-spectacular-waterfall-ranchi.jpg"
                  alt="Hundru Falls"
                  className="w-full h-48 object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">Hundru Falls</h3>
                <p className="text-muted-foreground mb-4">Spectacular 98-meter waterfall near Ranchi</p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/destination/hundru-falls">Explore on Map</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src="/tribal-heritage-museum-traditional-art-cultural-ar.jpg"
                  alt="Tribal Heritage"
                  className="w-full h-48 object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">Tribal Heritage</h3>
                <p className="text-muted-foreground mb-4">Rich cultural heritage and traditional art forms</p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/destination/tribal-heritage">Explore on Map</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

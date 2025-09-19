import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MagnifyingGlassIcon, FunnelIcon, HeartIcon } from "@heroicons/react/24/outline"

const products = [
  {
    id: "dokra-elephant",
    name: "Dokra Brass Elephant",
    vendor: "Ramesh Kumar",
    location: "Khunti District",
    description: "Traditional brass casting art form depicting an elephant, handcrafted using ancient techniques",
    image: "/dokra-brass-elephant-handicraft-traditional-tribal.jpg",
    price: 2500,
    originalPrice: 3000,
    rating: 4.8,
    reviews: 45,
    category: "Metal Craft",
    inStock: true,
    featured: true,
    tags: ["Handmade", "Traditional", "Brass", "Dokra Art"],
  },
  {
    id: "sohrai-painting",
    name: "Sohrai Wall Painting",
    vendor: "Sunita Devi",
    location: "Hazaribagh",
    description: "Traditional tribal wall art depicting harvest festival themes with natural pigments",
    image: "/sohrai-tribal-wall-painting-traditional-art-natura.jpg",
    price: 1800,
    originalPrice: 2200,
    rating: 4.9,
    reviews: 32,
    category: "Paintings",
    inStock: true,
    featured: true,
    tags: ["Traditional", "Natural Colors", "Tribal Art", "Festival"],
  },
  {
    id: "bamboo-basket",
    name: "Handwoven Bamboo Basket",
    vendor: "Tribal Craft Collective",
    location: "Gumla District",
    description: "Eco-friendly bamboo basket woven by tribal artisans, perfect for storage and decoration",
    image: "/handwoven-bamboo-basket-tribal-craft-eco-friendly.jpg",
    price: 800,
    originalPrice: 1000,
    rating: 4.6,
    reviews: 78,
    category: "Bamboo Craft",
    inStock: true,
    featured: false,
    tags: ["Eco-friendly", "Bamboo", "Storage", "Handwoven"],
  },
  {
    id: "tribal-jewelry",
    name: "Traditional Tribal Necklace",
    vendor: "Maya Artisans",
    location: "Simdega",
    description: "Authentic tribal jewelry made with beads, shells, and traditional materials",
    image: "/traditional-tribal-necklace-jewelry-beads-shells.jpg",
    price: 1200,
    originalPrice: 1500,
    rating: 4.7,
    reviews: 56,
    category: "Jewelry",
    inStock: true,
    featured: false,
    tags: ["Jewelry", "Beads", "Traditional", "Authentic"],
  },
  {
    id: "khovar-art",
    name: "Khovar Art Canvas",
    vendor: "Geeta Kumari",
    location: "Hazaribagh",
    description: "Traditional Khovar art on canvas featuring geometric patterns and nature motifs",
    image: "/khovar-art-canvas-geometric-patterns-nature-motifs.jpg",
    price: 2200,
    originalPrice: 2800,
    rating: 4.8,
    reviews: 28,
    category: "Paintings",
    inStock: false,
    featured: true,
    tags: ["Canvas", "Geometric", "Nature", "Traditional"],
  },
  {
    id: "terracotta-pot",
    name: "Decorative Terracotta Pot",
    vendor: "Pottery Collective",
    location: "Dumka",
    description: "Hand-molded terracotta pot with traditional tribal motifs and patterns",
    image: "/decorative-terracotta-pot-tribal-motifs-pottery.jpg",
    price: 600,
    originalPrice: 750,
    rating: 4.5,
    reviews: 92,
    category: "Pottery",
    inStock: true,
    featured: false,
    tags: ["Terracotta", "Decorative", "Handmade", "Pottery"],
  },
]

const categories = ["All", "Metal Craft", "Paintings", "Bamboo Craft", "Jewelry", "Pottery"]

export default function MarketplacePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Header Section */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12">
        <div className="container">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Tribal Marketplace</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover authentic handicrafts and traditional art directly from tribal artisans of Jharkhand
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search products..." className="pl-10" />
              </div>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <FunnelIcon className="h-4 w-4" />
                Filters
              </Button>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <HeartIcon className="h-4 w-4" />
                Wishlist (3)
              </Button>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={category === "All" ? "default" : "secondary"}
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Featured Products</h2>
              <p className="text-muted-foreground">Handpicked authentic crafts from our artisan partners</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {products
              .filter((product) => product.featured)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </div>
      </section>

      {/* All Products */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">All Products</h2>
              <p className="text-muted-foreground">{products.length} products available</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                Sort by: Popular
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button size="lg" variant="outline">
              Load More Products
            </Button>
          </div>
        </div>
      </section>

      {/* Artisan Spotlight */}
      <section className="py-12">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Meet Our Artisans</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Supporting local communities by connecting you directly with skilled tribal artisans
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Ramesh Kumar",
                craft: "Dokra Metal Casting",
                location: "Khunti District",
                experience: "25+ years",
                image: "/artisan-ramesh-kumar-dokra-metal-casting.jpg",
              },
              {
                name: "Sunita Devi",
                craft: "Sohrai & Khovar Painting",
                location: "Hazaribagh",
                experience: "15+ years",
                image: "/artisan-sunita-devi-sohrai-khovar-painting.jpg",
              },
              {
                name: "Maya Collective",
                craft: "Traditional Jewelry",
                location: "Simdega",
                experience: "30+ years",
                image: "/artisan-maya-collective-traditional-jewelry.jpg",
              },
            ].map((artisan) => (
              <Card key={artisan.name} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-4 overflow-hidden">
                    <img
                      src={artisan.image || "/placeholder.svg"}
                      alt={artisan.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{artisan.name}</h3>
                  <p className="text-primary font-medium mb-1">{artisan.craft}</p>
                  <p className="text-muted-foreground text-sm mb-2">{artisan.location}</p>
                  <Badge variant="outline">{artisan.experience}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

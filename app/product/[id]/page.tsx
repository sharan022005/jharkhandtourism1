import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { ShoppingCartIcon, HeartIcon, ShareIcon, TruckIcon, ShieldCheckIcon } from "@heroicons/react/24/outline"
import { StarIcon as StarSolidIcon } from "@heroicons/react/24/solid"

// Mock data - in real app this would come from API/database
const productData = {
  "dokra-elephant": {
    id: "dokra-elephant",
    name: "Dokra Brass Elephant",
    vendor: "Ramesh Kumar",
    location: "Khunti District",
    description:
      "This exquisite Dokra brass elephant is a masterpiece of traditional tribal art from Jharkhand. Crafted using the ancient lost-wax casting technique that has been passed down through generations, this piece represents the rich cultural heritage of the region. The intricate details and unique patina make each piece one-of-a-kind. Perfect for home decoration or as a meaningful gift that supports local artisans.",
    image: "/dokra-brass-elephant-handicraft.jpg",
    price: 2500,
    originalPrice: 3000,
    rating: 4.8,
    reviews: 45,
    category: "Metal Craft",
    inStock: true,
    tags: ["Handmade", "Traditional", "Brass", "Dokra Art"],
    specifications: {
      Material: "Brass",
      Technique: "Lost-wax casting",
      Dimensions: "15cm x 10cm x 8cm",
      Weight: "800g",
      Origin: "Khunti District, Jharkhand",
    },
    gallery: [
      "/dokra-brass-elephant-handicraft.jpg",
      "/dokra-elephant-side-view.jpg",
      "/dokra-elephant-detail.jpg",
      "/dokra-crafting-process.jpg",
    ],
    vendorInfo: {
      name: "Ramesh Kumar",
      experience: "25+ years",
      speciality: "Dokra Metal Casting",
      location: "Khunti District",
      rating: 4.9,
      totalProducts: 23,
    },
  },
}

interface PageProps {
  params: {
    id: string
  }
}

export default function ProductDetailPage({ params }: PageProps) {
  const product = productData[params.id as keyof typeof productData]

  if (!product) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <p className="text-muted-foreground">The product you're looking for doesn't exist.</p>
        </div>
        <Footer />
      </div>
    )
  }

  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="py-12">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="relative">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-96 object-cover rounded-lg"
                />
                {discountPercentage > 0 && (
                  <Badge variant="destructive" className="absolute top-4 left-4">
                    -{discountPercentage}% OFF
                  </Badge>
                )}
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.gallery.map((image, index) => (
                  <img
                    key={index}
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-20 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                  />
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary">{product.category}</Badge>
                  {product.inStock ? (
                    <Badge variant="outline" className="text-green-600 border-green-600">
                      In Stock
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-red-600 border-red-600">
                      Out of Stock
                    </Badge>
                  )}
                </div>
                <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
                <p className="text-muted-foreground mb-2">by {product.vendor}</p>
                <p className="text-sm text-muted-foreground mb-4">{product.location}</p>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <StarSolidIcon
                        key={i}
                        className={`h-5 w-5 ${i < Math.floor(product.rating) ? "text-yellow-500" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  <span className="font-semibold">{product.rating}</span>
                  <span className="text-muted-foreground">({product.reviews} reviews)</span>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <span className="text-3xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
                  {product.originalPrice && (
                    <span className="text-xl text-muted-foreground line-through">
                      ₹{product.originalPrice.toLocaleString()}
                    </span>
                  )}
                  {discountPercentage > 0 && <Badge variant="destructive">Save {discountPercentage}%</Badge>}
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>

              <Separator />

              {/* Purchase Options */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <label className="text-sm font-medium">Quantity:</label>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="bg-transparent">
                      -
                    </Button>
                    <Input type="number" value="1" className="w-16 text-center" />
                    <Button variant="outline" size="sm" className="bg-transparent">
                      +
                    </Button>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button size="lg" className="flex-1" disabled={!product.inStock}>
                    <ShoppingCartIcon className="h-5 w-5 mr-2" />
                    Add to Cart
                  </Button>
                  <Button size="lg" variant="outline" className="bg-transparent">
                    <HeartIcon className="h-5 w-5" />
                  </Button>
                  <Button size="lg" variant="outline" className="bg-transparent">
                    <ShareIcon className="h-5 w-5" />
                  </Button>
                </div>

                <Button size="lg" variant="secondary" className="w-full" disabled={!product.inStock}>
                  Buy Now
                </Button>
              </div>

              <Separator />

              {/* Shipping & Returns */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <TruckIcon className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Free Shipping</p>
                    <p className="text-sm text-muted-foreground">Delivery in 5-7 business days</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheckIcon className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Authenticity Guaranteed</p>
                    <p className="text-sm text-muted-foreground">Direct from verified artisans</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Specifications */}
          <div className="mt-12 grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Product Specifications</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <span className="text-muted-foreground">{key}:</span>
                        <span className="font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Vendor Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4">About the Artisan</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                      <span className="font-semibold">{product.vendorInfo.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-semibold">{product.vendorInfo.name}</p>
                      <p className="text-sm text-muted-foreground">{product.vendorInfo.speciality}</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Experience:</span>
                      <span>{product.vendorInfo.experience}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Location:</span>
                      <span>{product.vendorInfo.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Products:</span>
                      <span>{product.vendorInfo.totalProducts}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Rating:</span>
                      <div className="flex items-center gap-1">
                        <StarSolidIcon className="h-4 w-4 text-yellow-500" />
                        <span>{product.vendorInfo.rating}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full mt-4 bg-transparent">
                    View All Products
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

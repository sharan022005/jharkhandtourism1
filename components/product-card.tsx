import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCartIcon, HeartIcon } from "@heroicons/react/24/outline"
import { StarIcon as StarSolidIcon } from "@heroicons/react/24/solid"

interface Product {
  id: string
  name: string
  vendor: string
  location: string
  description: string
  image: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  category: string
  inStock: boolean
  featured: boolean
  tags: string[]
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
      <div className="relative">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm">
            {product.category}
          </Badge>
          {product.featured && <Badge className="bg-primary/90 backdrop-blur-sm">Featured</Badge>}
          {discountPercentage > 0 && (
            <Badge variant="destructive" className="bg-red-500/90 backdrop-blur-sm">
              -{discountPercentage}%
            </Badge>
          )}
        </div>
        <div className="absolute top-4 right-4">
          <Button size="sm" variant="secondary" className="bg-background/90 backdrop-blur-sm hover:bg-background">
            <HeartIcon className="h-4 w-4" />
          </Button>
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="secondary" className="bg-background text-foreground">
              Out of Stock
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-1">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground mb-1">by {product.vendor}</p>
            <p className="text-xs text-muted-foreground mb-2">{product.location}</p>
            <p className="text-muted-foreground text-sm line-clamp-2">{product.description}</p>
          </div>

          <div className="flex items-center gap-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <StarSolidIcon
                  key={i}
                  className={`h-4 w-4 ${i < Math.floor(product.rating) ? "text-yellow-500" : "text-gray-300"}`}
                />
              ))}
            </div>
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-muted-foreground">({product.reviews})</span>
          </div>

          <div className="flex flex-wrap gap-1">
            {product.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {product.tags.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{product.tags.length - 2}
              </Badge>
            )}
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button size="sm" className="flex-1" disabled={!product.inStock} asChild>
              <Link href={`/product/${product.id}`}>View Details</Link>
            </Button>
            <Button size="sm" variant="outline" disabled={!product.inStock} className="bg-transparent">
              <ShoppingCartIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

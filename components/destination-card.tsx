import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPinIcon, ClockIcon, CurrencyRupeeIcon } from "@heroicons/react/24/outline"
import { StarIcon as StarSolidIcon } from "@heroicons/react/24/solid"

interface Destination {
  id: string
  name: string
  location: string
  description: string
  image: string
  rating: number
  reviews: number
  category: string
  price: string
  duration: string
  highlights: string[]
}

interface DestinationCardProps {
  destination: Destination
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
      <div className="relative">
        <img
          src={destination.image || "/placeholder.svg"}
          alt={destination.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm">
            {destination.category}
          </Badge>
        </div>
        <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
          <StarSolidIcon className="h-4 w-4 text-yellow-500" />
          <span className="text-sm font-medium">{destination.rating}</span>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
              {destination.name}
            </h3>
            <div className="flex items-center gap-1 text-muted-foreground mb-2">
              <MapPinIcon className="h-4 w-4" />
              <span className="text-sm">{destination.location}</span>
            </div>
            <p className="text-muted-foreground text-sm line-clamp-2">{destination.description}</p>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1 text-muted-foreground">
              <ClockIcon className="h-4 w-4" />
              <span>{destination.duration}</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <CurrencyRupeeIcon className="h-4 w-4" />
              <span>{destination.price}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1">
            {destination.highlights.slice(0, 2).map((highlight) => (
              <Badge key={highlight} variant="outline" className="text-xs">
                {highlight}
              </Badge>
            ))}
            {destination.highlights.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{destination.highlights.length - 2} more
              </Badge>
            )}
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-1">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <StarSolidIcon
                    key={i}
                    className={`h-4 w-4 ${i < Math.floor(destination.rating) ? "text-yellow-500" : "text-gray-300"}`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">({destination.reviews})</span>
            </div>
            <Button size="sm" asChild>
              <Link href={`/destination/${destination.id}`}>View Details</Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

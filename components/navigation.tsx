"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  MapIcon,
  HomeIcon,
  CalendarIcon,
  ShoppingBagIcon,
  UserIcon,
  GlobeAltIcon,
  UserGroupIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline"
import { cn } from "@/lib/utils"

const touristNavigation = [
  { name: "Home", href: "/", icon: HomeIcon },
  { name: "Destinations", href: "/destinations", icon: MapIcon },
  { name: "Itinerary", href: "/itinerary", icon: CalendarIcon },
  { name: "Marketplace", href: "/marketplace", icon: ShoppingBagIcon },
  { name: "Profile", href: "/profile", icon: UserIcon },
]

const adminNavigation = [
  { name: "Dashboard", href: "/admin", icon: HomeIcon },
  { name: "Providers", href: "/admin/providers", icon: UserGroupIcon },
  { name: "Analytics", href: "/admin/analytics", icon: MapIcon },
  { name: "Licenses", href: "/admin/licenses", icon: CalendarIcon },
]

export function Navigation() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout, isLoading } = useAuth()
  const isAdminPortal = pathname.startsWith("/admin")
  const navigation = isAdminPortal ? adminNavigation : touristNavigation

  const handleLogout = async () => {
    console.log("[v0] Logout button clicked")
    await logout()
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <GlobeAltIcon className="h-8 w-8 text-primary" />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-primary">Jharkhand Tourism</span>
              <span className="text-xs text-muted-foreground">
                {isAdminPortal ? "Government Portal" : "Tourist Portal"}
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary",
                    pathname === item.href ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm">
            हिंदी
          </Button>
          {isLoading ? (
            <div className="h-8 w-16 animate-pulse bg-muted rounded" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.svg" alt={user.name} />
                    <AvatarFallback>{user.name?.charAt(0)?.toUpperCase() || "U"}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium">{user.name}</p>
                    <p className="w-[200px] truncate text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="flex items-center gap-2">
                    <UserIcon className="h-4 w-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-2">
                  <ArrowRightOnRectangleIcon className="h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button size="sm" onClick={() => router.push("/auth/login")}>
              Sign In
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}

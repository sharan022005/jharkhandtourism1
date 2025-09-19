import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { verifyToken } from "./lib/auth-utils"

// Define protected routes
const protectedRoutes = ["/profile", "/admin", "/government", "/dashboard"]

const authRoutes = ["/auth/login", "/auth/register"]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get("auth-token")?.value

  // Check if the current path is protected
  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route))

  // Check if the current path is an auth route
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route))

  // If user is authenticated and trying to access auth routes, redirect to home
  if (token && isAuthRoute) {
    try {
      const payload = verifyToken(token)
      if (payload.role === "government") {
        return NextResponse.redirect(new URL("/government", request.url))
      }
      return NextResponse.redirect(new URL("/", request.url))
    } catch (error) {
      // Token is invalid, clear it and continue to auth route
      const response = NextResponse.next()
      response.cookies.delete("auth-token")
      return response
    }
  }

  // If accessing protected route without token, redirect to login
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  // If accessing protected route with token, verify it
  if (isProtectedRoute && token) {
    try {
      const payload = verifyToken(token)

      // Check role-based access
      if (pathname.startsWith("/government") && payload.role !== "government") {
        return NextResponse.redirect(new URL("/", request.url))
      }

      if (pathname.startsWith("/admin") && payload.role !== "government") {
        return NextResponse.redirect(new URL("/", request.url))
      }
    } catch (error) {
      // Token is invalid, clear it and redirect to login
      const response = NextResponse.redirect(new URL("/auth/login", request.url))
      response.cookies.delete("auth-token")
      return response
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!api|_next/static|_next/image|favicon.ico|public).*)",
  ],
}

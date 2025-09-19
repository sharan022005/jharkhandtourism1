import type { NextRequest } from "next/server"
import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production"

export interface JWTPayload {
  userId: string
  email: string
  role: string
}

export function verifyToken(token: string): JWTPayload {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload
  } catch (error) {
    throw new Error("Invalid or expired token")
  }
}

export function getTokenFromRequest(request: NextRequest): string | null {
  return request.cookies.get("auth-token")?.value || null
}

export function requireAuth(request: NextRequest): JWTPayload {
  const token = getTokenFromRequest(request)
  if (!token) {
    throw new Error("No authentication token found")
  }
  return verifyToken(token)
}

export function requireRole(request: NextRequest, allowedRoles: string[]): JWTPayload {
  const payload = requireAuth(request)
  if (!allowedRoles.includes(payload.role)) {
    throw new Error("Insufficient permissions")
  }
  return payload
}

import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse } from 'next/server'
import { routing } from '@/i18n/routing'

const intlMiddleware = createMiddleware(routing)

const routePermissions: Record<string, string[]> = {
  '/student': ['Student'],
  '/teacher': ['Teacher'],
  '/admin': ['Admin'],
}

export function proxy(request: NextRequest) {
  // Run next-intl first
  const intlResponse = intlMiddleware(request)

  const pathname = request.nextUrl.pathname

  // Remove locale from pathname
  const normalizedPath = pathname.replace(/^\/(en|vi)(?=\/|$)/, '') || '/'

  const matchedRoute = Object.keys(routePermissions).find(route =>
    normalizedPath.startsWith(route)
  )

  if (!matchedRoute) {
    return intlResponse
  }

  const accessToken = request.cookies.get('accessToken')?.value
  const role = request.cookies.get('role')?.value

  if (!accessToken) {
    const locale = pathname.split('/')[1]
    return NextResponse.redirect(
      new URL(`/${locale}/login`, request.url)
    )
  }

  const allowedRoles = routePermissions[matchedRoute]

  if (!role || !allowedRoles.includes(role)) {
    const locale = pathname.split('/')[1]
    return NextResponse.redirect(
      new URL(`/${locale}/unauthorized`, request.url)
    )
  }

  return intlResponse
}

export const config = {
  matcher: [
    '/((?!api|_next|_vercel|.*\\..*).*)'
  ]
}
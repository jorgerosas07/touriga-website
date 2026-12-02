import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Supported locales
const locales = ['en', 'pt', 'fr']
const defaultLocale = 'en'

// While SITE_PASSWORD is set (Vercel → Settings → Environment Variables), the whole site asks for a password.
// Remove the variable and redeploy to open the site to the public.
function locked(request: NextRequest) {
  const password = process.env.SITE_PASSWORD
  if (!password) return null
  const header = request.headers.get('authorization')
  if (header?.startsWith('Basic ')) {
    try {
      const decoded = atob(header.slice(6))
      if (decoded.slice(decoded.indexOf(':') + 1) === password) return null
    } catch {}
  }
  return new NextResponse('Password required', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Quinta da Touriga-Chã", charset="UTF-8"', 'X-Robots-Tag': 'noindex, nofollow' } })
}

export function middleware(request: NextRequest) {
  const blocked = locked(request)
  if (blocked) return blocked
  const { pathname } = request.nextUrl
  
  // 1. AGE GATE LOGIC (Cookie Check)
  // Check if the user has already passed the age gate
  const hasPassedAgeGate = request.cookies.has('age_verified')
  
  // If they are trying to access the site without verification, 
  // they will still be allowed to route, but the Client Component will read this cookie
  // and force the cinematic overlay if it is missing.
  
  // 2. i18n ROUTING LOGIC
  // Check if there is any supported locale in the pathname
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  if (pathnameHasLocale) return

  // Redirect if there is no locale
  request.nextUrl.pathname = `/${defaultLocale}${pathname}`
  return NextResponse.redirect(request.nextUrl)
}

export const config = {
  matcher: [
    // Skip all internal paths (_next) and static assets
    '/((?!_next|api|favicon.ico|icon.png|apple-icon.png|robots.txt|sitemap.xml|llms.txt|og.jpg|assets|images|compare).*)',
  ],
}

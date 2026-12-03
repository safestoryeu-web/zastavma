import { NextRequest, NextResponse } from 'next/server'
import { defaultLocale, locales } from './lib/i18n/config'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  const pathnameHasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  )

  if (pathnameHasLocale) {
    const segment = pathname.split('/')[1]
    if (segment === defaultLocale) {
      const url = request.nextUrl.clone()
      url.pathname = pathname.replace(/^\/sk/, '') || '/'
      return NextResponse.redirect(url)
    }
    return NextResponse.next()
  }

  const url = request.nextUrl.clone()
  url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: ['/((?!_next|images|docs|favicon.ico|.*\\..*).*)'],
}

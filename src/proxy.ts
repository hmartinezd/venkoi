import { NextResponse, type NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from '@/i18n/routing';

const localeMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  if (
    pathname === '/mitzone/privacy' ||
    pathname === '/mitzone/delete-account' ||
    pathname === '/mitzone/child-safety' ||
    pathname === '/mitzone/reports' ||
    pathname === '/mitzone/reports/session'
  ) {
    return NextResponse.next();
  }
  return localeMiddleware(request);
}

export const config = {
  matcher: ['/', '/(en|es)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)']
};

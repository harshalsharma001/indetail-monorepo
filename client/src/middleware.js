import { NextResponse } from 'next/server';

const API_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL?.replace(/\/+$/, '');

export function middleware(request) {
  const url = request.nextUrl;
  const pathname = url.pathname;

  // 1. Handle API proxy rewrite first
  if (pathname.startsWith('/api/proxy')) {
    const queryString = url.search || '';
    const targetUrl = `${API_BASE_URL}${pathname.replace(
      '/api/proxy',
      ''
    )}${queryString}`;
    return NextResponse.rewrite(targetUrl);
  }

  // If none of the above conditions matched, allow request to proceed
  return NextResponse.next();
}

export const config = {
  matcher: ['/:path*', '/(en|es)/:path*', '/api/proxy/:path*'],
};

// middleware.js
import { NextResponse } from 'next/server';

const publicRoutes = ['/'];
const protectedDashboardPrefix = '/dashboard';

const ROUTES = {
  ADMIN_DASHBOARD: '/dashboard/dashboard-admin',
  LOGIN: '/',
};

// Parse cookie JSON
function getUserData(cookie) {
  try {
    return cookie?.value ? JSON.parse(cookie.value) : null;
  } catch {
    return null;
  }
}

export function middleware(request) {
  const pathname = request.nextUrl.pathname;
  const cookies = request.cookies;
  const token = cookies.get('authToken')?.value;
  const userData = getUserData(cookies.get('userData'));
  const isAuthenticated = !!token;

  //  Prevent dashboard access if not authenticated
  if (!isAuthenticated && pathname.startsWith(protectedDashboardPrefix)) {
    return NextResponse.redirect(new URL(ROUTES.LOGIN, request.url));
  }

  // //  Prevent access to public login if already authenticated
  if (isAuthenticated && publicRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL(ROUTES.ADMIN_DASHBOARD, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};

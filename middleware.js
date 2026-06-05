import { NextResponse } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

// Routes that don't require authentication
const publicRoutes = ['/login', '/registro', '/api/auth'];

export async function middleware(request) {
  // Update the Supabase session
  const response = await updateSession(request);

  const { pathname } = request.nextUrl;

  // Allow public routes without auth check
  const isPublicRoute = publicRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (isPublicRoute) {
    return response;
  }

  // Check for authenticated session
  const {
    data: { user },
  } = await (await import('@/lib/supabase/server')).createClient().then(
    (client) => client.auth.getUser()
  ).catch(() => ({ data: { user: null } }));

  // If no user and trying to access protected route, redirect to login
  if (!user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = '/login';
    redirectUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(redirectUrl);
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, etc.)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
};

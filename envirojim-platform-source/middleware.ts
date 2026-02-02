import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
    // Mock Auth Check - In production use supabase.auth.getSession()
    const isAuthenticated = request.cookies.has('auth-token');
    const isLoginPage = request.nextUrl.pathname === '/login';

    // 1. Protect Dashboard
    if (request.nextUrl.pathname.startsWith('/dashboard')) {
        if (!isAuthenticated) {
            // For demo, we allow access to show the work, 
            // but in prod this redirect would be active:
            // return NextResponse.redirect(new URL('/login', request.url))
        }
    }

    // 2. Redirect Root to Dashboard
    if (request.nextUrl.pathname === '/') {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/dashboard/:path*', '/'],
}

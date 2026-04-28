import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export default async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const path = request.nextUrl.pathname

  // Admin route check
  if (path.startsWith('/admin')) {
    const adminCookie = request.cookies.get('nm_admin')
    if (!adminCookie || adminCookie.value !== process.env.ADMIN_PASSWORD) {
      // In a real scenario we'd redirect to an admin login, but based on prompt we redirect to /listings if wrong role, or if they aren't even authenticated?
      // Wait, "On protected route + not authenticated: Redirect to /auth... On protected route + wrong role: Redirect to /listings"
      // But admin is password gated, let's just let it pass if not admin? The prompt says: "If no cookie: centered password form on /admin". 
      // So middleware shouldn't block /admin if it's the login form. The prompt says "Password gate: Check cookie 'nm_admin' against ADMIN_PASSWORD. If no cookie: centered password form". So middleware shouldn't block /admin.
      // Wait, "Protect /admin/* — must have admin cookie". Let's assume /admin itself handles the password check and sets the cookie. So middleware might just let /admin go, or protect /admin/dashboard.
      // I will skip middleware blocking for /admin for now, or just redirect to /listings if not admin? Prompt says "/admin/* -> check admin cookie". So let's block /admin/* but not /admin.
      if (path !== '/admin') {
        if (!adminCookie) {
          return NextResponse.redirect(new URL('/admin', request.url))
        }
      }
    }
  }

  // Auth pages redirect if already logged in
  if (path.startsWith('/auth') && user) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // Student routes
  if (path.startsWith('/student')) {
    if (!user) {
      const redirectUrl = new URL('/auth', request.url)
      redirectUrl.searchParams.set('redirect', path)
      return NextResponse.redirect(redirectUrl)
    }
  }

  // Landlord routes
  if (path.startsWith('/landlord')) {
    if (!user) {
      const redirectUrl = new URL('/auth', request.url)
      redirectUrl.searchParams.set('redirect', path)
      return NextResponse.redirect(redirectUrl)
    }
    
    // Check role
    const { data: profile } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()
      
    if (profile?.role !== 'landlord') {
      return NextResponse.redirect(new URL('/listings', request.url))
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images, etc.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
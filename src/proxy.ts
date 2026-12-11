import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const NO_STORE = "private, no-cache, no-store, max-age=0, must-revalidate";

/**
 * Runs only on /desk paths (see matcher), so public pages stay static.
 * Refreshes the Supabase session, applies Supabase's cache headers, sends
 * signed-out visitors to /desk/login, and never lets the CDN cache a desk page.
 */
export async function proxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const isLogin = request.nextUrl.pathname.startsWith("/desk/login");

  if (!url || !key) {
    const res = isLogin ? NextResponse.next({ request }) : NextResponse.redirect(new URL("/desk/login", request.url));
    res.headers.set("Cache-Control", NO_STORE);
    return res;
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.entries(headers).forEach(([k, v]) => response.headers.set(k, v));
      },
    },
  });

  // Do not run code between createServerClient and getClaims().
  const { data } = await supabase.auth.getClaims();
  const signedIn = Boolean(data?.claims?.sub);

  if (!signedIn && !isLogin) {
    const redirect = NextResponse.redirect(new URL("/desk/login", request.url));
    response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
    redirect.headers.set("Cache-Control", NO_STORE);
    return redirect;
  }

  response.headers.set("Cache-Control", NO_STORE);
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/desk", "/desk/:path*"],
};

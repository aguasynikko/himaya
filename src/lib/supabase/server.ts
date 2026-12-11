import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient as createPlainClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { supabaseEnv } from "./env";

/** Cookie-aware client for the Reservations desk: queries run as the signed-in user, so RLS decides. */
export async function createDeskClient() {
  const env = supabaseEnv();
  if (!env) return null;
  const cookieStore = await cookies();
  return createServerClient(env.url, env.key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Called from a Server Component; the proxy refreshes sessions and sets cache headers.
        }
      },
    },
  });
}

/** Guest client for the public form: never reads cookies, so inserts always run as anon. */
export function createGuestClient() {
  const env = supabaseEnv();
  if (!env) return null;
  return createPlainClient(env.url, env.key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

import { createClient } from "@supabase/supabase-js";

/**
 * Client Supabase service role — serveur uniquement (bypass RLS).
 * Ne jamais importer dans un Client Component.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  const missing: string[] = [];
  if (!url) missing.push("NEXT_PUBLIC_SUPABASE_URL");
  if (!serviceRoleKey) missing.push("SUPABASE_SERVICE_ROLE_KEY");

  if (missing.length > 0) {
    throw new Error(
      `Supabase (serveur) : ajoutez dans .env.local : ${missing.join(", ")}. ` +
        "Clé service_role : Supabase → Project Settings → API → service_role (secret). " +
        "Ne pas utiliser la clé publishable sb_publishable_…. Redémarrez npm run dev.",
    );
  }

  return createClient(url!, serviceRoleKey!, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

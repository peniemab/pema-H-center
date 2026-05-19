/**
 * Vérifie la connexion Supabase (service role) et les tables du socle.
 * Usage : node scripts/verify-supabase.mjs
 */
import { readFileSync } from "fs";
import { resolve } from "path";
import { createClient } from "@supabase/supabase-js";

function loadEnvLocal() {
  const path = resolve(process.cwd(), ".env.local");
  try {
    const raw = readFileSync(path, "utf8");
    for (const line of raw.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = val;
    }
  } catch {
    console.error("Fichier .env.local introuvable.");
    process.exit(1);
  }
}

loadEnvLocal();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  console.error(
    "Manquant dans .env.local : NEXT_PUBLIC_SUPABASE_URL et/ou SUPABASE_SERVICE_ROLE_KEY",
  );
  process.exit(1);
}

const supabase = createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const tables = [
  "hospitals",
  "staff",
  "invitations",
  "hospital_onboarding_tokens",
];

let ok = true;

for (const table of tables) {
  const { error } = await supabase.from(table).select("id").limit(1);
  if (error) {
    console.error(`✗ ${table}: ${error.message}`);
    ok = false;
  } else {
    console.log(`✓ table ${table} accessible`);
  }
}

if (ok) {
  console.log("\nSupabase OK — vous pouvez lancer npm run dev et tester les parcours.");
} else {
  console.log(
    "\nExécutez supabase/sql/01_schema_socle.sql dans le SQL Editor Supabase (projet vide).",
  );
  process.exit(1);
}

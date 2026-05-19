import { NextResponse } from "next/server";
import { redirectPathForResolved } from "@/lib/auth/resolve-staff";
import { clearAuthFlowCookies } from "@/lib/auth/cookies";
import { getHospitalById } from "@/lib/db/hospitals";
import { getStaffByUserId } from "@/lib/db/staff";
import { createClient } from "@/lib/supabase/server";

function isSupabaseConfigError(error: unknown): boolean {
  return (
    error instanceof Error && error.message.includes("Supabase (serveur)")
  );
}

export async function GET(request: Request) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const origin = new URL(request.url).origin;

  if (!data.user) {
    return NextResponse.redirect(new URL("/", origin));
  }

  try {
    const staff = await getStaffByUserId(data.user.id);

    if (!staff || staff.status !== "active") {
      await clearAuthFlowCookies();
      return NextResponse.redirect(new URL("/", origin));
    }

    const hospital =
      staff.hospital_id != null ? await getHospitalById(staff.hospital_id) : null;

    return NextResponse.redirect(
      new URL(redirectPathForResolved({ staff, hospital }), origin),
    );
  } catch (error) {
    if (isSupabaseConfigError(error)) {
      await clearAuthFlowCookies();
      return NextResponse.redirect(new URL("/auth/error?code=config", origin));
    }
    await clearAuthFlowCookies();
    console.error("[post-login] resolve Supabase staff:", error);
    return NextResponse.redirect(
      new URL("/auth/error?code=provision", origin),
    );
  }
}

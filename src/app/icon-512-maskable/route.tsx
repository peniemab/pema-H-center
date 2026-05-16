import { brandIconResponse } from "@/lib/brand-icon-response";

export async function GET() {
  return brandIconResponse(512, true);
}

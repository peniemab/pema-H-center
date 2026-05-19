import { redirect } from "next/navigation";
import { getDiscoverAccess } from "@/lib/auth/discover-access";
import { getRoleHomePath } from "@/lib/auth/types";

export default async function DiscoverLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { session, resolved } = await getDiscoverAccess();

  if (resolved) {
    redirect(getRoleHomePath(resolved.staff.role));
  }

  return children;
}

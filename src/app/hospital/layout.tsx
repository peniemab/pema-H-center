import { redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { requireHospitalDirection } from "@/lib/auth/require-role";
import { auth0 } from "@/lib/auth0";

export default async function HospitalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth0.getSession();
  if (!session?.user) {
    redirect("/auth/login");
  }

  await requireHospitalDirection();

  return <AppShell user={session.user}>{children}</AppShell>;
}

import { redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { auth0 } from "@/lib/auth0";

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth0.getSession();

  if (!session?.user) {
    redirect("/auth/login");
  }

  return <AppShell user={session.user}>{children}</AppShell>;
}

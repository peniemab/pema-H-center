"use client";

import type { User } from "@auth0/nextjs-auth0/types";
import { DiscoverHeader } from "@/components/discover/discover-header";
import { DiscoverSidebar } from "@/components/discover/discover-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

type DiscoverShellProps = {
  user: User | null;
  showDiscoverBadge: boolean;
  children: React.ReactNode;
};

export function DiscoverShell({
  user,
  showDiscoverBadge,
  children,
}: DiscoverShellProps) {
  return (
    <SidebarProvider>
      <DiscoverSidebar />
      <SidebarInset>
        <DiscoverHeader user={user} showDiscoverBadge={showDiscoverBadge} />
        <div className="flex flex-1 flex-col">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}

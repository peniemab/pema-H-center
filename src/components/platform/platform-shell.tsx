"use client";

import { PlatformHeader } from "@/components/platform/platform-header";
import { PlatformSidebar } from "@/components/platform/platform-sidebar";
import type { StaffRow } from "@/lib/db/staff";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

type PlatformShellProps = {
  staff: Pick<StaffRow, "first_name" | "last_name" | "email">;
  children: React.ReactNode;
};

export function PlatformShell({ staff, children }: PlatformShellProps) {
  return (
    <SidebarProvider>
      <PlatformSidebar />
      <SidebarInset>
        <PlatformHeader staff={staff} />
        <div className="flex flex-1 flex-col">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}

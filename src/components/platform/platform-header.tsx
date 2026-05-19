"use client";

import type { User } from "@auth0/nextjs-auth0/types";
import type { StaffRow } from "@/lib/db/staff";
import { LogoutIconButton } from "@/components/logout-icon-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SidebarTrigger } from "@/components/ui/sidebar";

type PlatformHeaderProps = {
  user: User;
  staff: Pick<StaffRow, "first_name" | "last_name" | "email">;
};

function getInitials(
  staff: Pick<StaffRow, "first_name" | "last_name" | "email">,
  user: User,
) {
  const fromStaff = [staff.first_name, staff.last_name]
    .filter(Boolean)
    .map((p) => p!.charAt(0))
    .join("");
  if (fromStaff.length >= 1) {
    return fromStaff.slice(0, 2).toUpperCase();
  }
  const source = user.name ?? user.email ?? "?";
  return source
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function PlatformHeader({ user, staff }: PlatformHeaderProps) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border bg-background px-4">
      <SidebarTrigger />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">
          PEMA Platform
        </p>
        <p className="truncate text-xs text-muted-foreground">
          Administration SaaS
        </p>
      </div>
      <span className="hidden rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary sm:inline">
        Superadmin
      </span>
      <Avatar className="size-8" title={staff.email}>
        {user.picture ? <AvatarImage src={user.picture} alt="" /> : null}
        <AvatarFallback>{getInitials(staff, user)}</AvatarFallback>
      </Avatar>
      <LogoutIconButton />
    </header>
  );
}


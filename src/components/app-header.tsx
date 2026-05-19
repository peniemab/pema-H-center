"use client";

import type { User } from "@auth0/nextjs-auth0/types";
import { brand } from "@/lib/brand";
import { LogoutIconButton } from "@/components/logout-icon-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SidebarTrigger } from "@/components/ui/sidebar";

type AppHeaderProps = {
  user: User;
};

function getInitials(user: User) {
  const source = user.name ?? user.email ?? "?";
  return source
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function AppHeader({ user }: AppHeaderProps) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border bg-background px-4">
      <SidebarTrigger />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">
          {brand.texts.dashboardGreeting}
        </p>
      </div>
      <Avatar className="size-8" title={user.email ?? undefined}>
        {user.picture ? <AvatarImage src={user.picture} alt="" /> : null}
        <AvatarFallback>{getInitials(user)}</AvatarFallback>
      </Avatar>
      <LogoutIconButton />
    </header>
  );
}

"use client";

import type { User } from "@auth0/nextjs-auth0/types";
import { brand } from "@/lib/brand";
import { DiscoverModeBadge } from "@/components/discover/discover-mode-badge";
import { LoginIconButton } from "@/components/discover/login-icon-button";
import { ObtainAccessButton } from "@/components/discover/obtain-access-button";
import { LogoutIconButton } from "@/components/logout-icon-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SidebarTrigger } from "@/components/ui/sidebar";

type DiscoverHeaderProps = {
  user: User | null;
  /** Bandeau « mode découverte » (visiteurs non connectés). */
  showDiscoverBadge: boolean;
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

export function DiscoverHeader({
  user,
  showDiscoverBadge,
}: DiscoverHeaderProps) {
  return (
    <>
    <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background px-3 sm:gap-3 sm:px-4">
      <SidebarTrigger />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">
          {brand.name}
        </p>
        <p className="truncate text-xs text-muted-foreground">
          {brand.productLabel}
        </p>
      </div>
      <ObtainAccessButton />
      {user ? (
        <>
          <Avatar className="size-8 shrink-0" title={user.email ?? undefined}>
            {user.picture ? <AvatarImage src={user.picture} alt="" /> : null}
            <AvatarFallback>{getInitials(user)}</AvatarFallback>
          </Avatar>
          <LogoutIconButton />
        </>
      ) : (
        <LoginIconButton />
      )}
    </header>
      {showDiscoverBadge ? <DiscoverModeBadge /> : null}
    </>
  );
}

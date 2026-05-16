"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import { authLoginUrl, brand } from "@/lib/brand";

export function AuthProfile() {
  const { user, isLoading } = useUser();

  if (isLoading) {
    return (
      <p className="text-sm text-muted" role="status">
        {brand.texts.loading}
      </p>
    );
  }

  if (user) {
    return (
      <div className="flex w-full flex-col items-center gap-6 rounded-2xl border border-border bg-surface p-8 shadow-sm sm:items-start">
        <div className="w-full border-b border-border pb-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
            {brand.texts.connectedLabel}
          </p>
          <p className="mt-1 text-sm text-muted">{brand.texts.connectedHint}</p>
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
          {user.picture ? (
            <img
              src={user.picture}
              alt=""
              className="h-16 w-16 rounded-full ring-4 ring-primary-light"
            />
          ) : (
            <div
              className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-xl font-semibold text-white"
              aria-hidden
            >
              {(user.name ?? user.email ?? "?").charAt(0).toUpperCase()}
            </div>
          )}
          <div className="text-center sm:text-left">
            <p className="text-xl font-semibold text-foreground">
              {user.name ?? user.email}
            </p>
            {user.email ? (
              <p className="text-sm text-muted">{user.email}</p>
            ) : null}
          </div>
        </div>

        <a
          href="/auth/logout"
          className="inline-flex h-11 w-full items-center justify-center rounded-lg border-2 border-primary px-6 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white sm:w-auto"
        >
          {brand.texts.logoutButton}
        </a>
      </div>
    );
  }

  return (
    <a
      href={authLoginUrl}
      className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-primary px-8 text-sm font-semibold text-white shadow-md transition-colors hover:bg-primary-dark sm:w-auto"
    >
      {brand.texts.loginButton}
    </a>
  );
}

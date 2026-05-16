"use client";

import { Auth0Provider } from "@auth0/nextjs-auth0/client";
import { SerwistProvider } from "@serwist/turbopack/react";
import type { User } from "@auth0/nextjs-auth0/types";

type ProvidersProps = {
  children: React.ReactNode;
  user?: User | null;
};

export function Providers({ children, user }: ProvidersProps) {
  return (
    <SerwistProvider swUrl="/serwist/sw.js" cacheOnNavigation={false}>
      <Auth0Provider user={user ?? undefined}>{children}</Auth0Provider>
    </SerwistProvider>
  );
}

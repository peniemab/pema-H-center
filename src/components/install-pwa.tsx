"use client";

import { useEffect, useState } from "react";
import { brand } from "@/lib/brand";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function InstallPwa() {
  const [installEvent, setInstallEvent] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setInstalled(true);
      return;
    }

    const onInstallable = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as BeforeInstallPromptEvent);
    };

    const onInstalled = () => {
      setInstalled(true);
      setInstallEvent(null);
    };

    window.addEventListener("beforeinstallprompt", onInstallable);
    window.addEventListener("appinstalled", onInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", onInstallable);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function handleInstall() {
    if (!installEvent) return;
    await installEvent.prompt();
    const { outcome } = await installEvent.userChoice;
    setInstallEvent(null);
    if (outcome === "dismissed") setDismissed(true);
  }

  if (installed) {
    return (
      <p className="text-sm font-medium text-secondary">
        Application installée sur cet appareil.
      </p>
    );
  }

  if (installEvent) {
    return (
      <button
        type="button"
        onClick={handleInstall}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border-2 border-secondary bg-secondary/10 px-6 text-sm font-semibold text-primary-dark transition-colors hover:bg-secondary/20 sm:w-auto"
      >
        <span aria-hidden>↓</span>
        Installer {brand.name}
      </button>
    );
  }

  if (dismissed) {
    return (
      <p className="text-sm text-muted">
        Installation refusée. Utilisez le menu du navigateur (icône dans la
        barre d’adresse) pour installer l’application.
      </p>
    );
  }

  return (
    <p className="text-sm text-muted">
      L’installation sera proposée ici dès que le navigateur valide la PWA
      (service worker actif). Sinon : menu du navigateur → Installer
      l’application.
    </p>
  );
}

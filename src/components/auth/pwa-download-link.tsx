"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function PwaDownloadLink() {
  const [installEvent, setInstallEvent] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setInstalled(true);
      return;
    }

    const onInstallable = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as BeforeInstallPromptEvent);
      setMessage(null);
    };

    const onInstalled = () => {
      setInstalled(true);
      setInstallEvent(null);
      setMessage("Application installée sur cet appareil.");
    };

    window.addEventListener("beforeinstallprompt", onInstallable);
    window.addEventListener("appinstalled", onInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", onInstallable);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function installApp() {
    if (!installEvent) {
      setMessage(
        "Si le bouton d'installation n'apparaît pas, utilisez le menu du navigateur puis « Installer l'application ».",
      );
      return;
    }

    await installEvent.prompt();
    const { outcome } = await installEvent.userChoice;
    setInstallEvent(null);

    if (outcome === "dismissed") {
      setMessage("Installation annulée. Vous pouvez réessayer depuis le menu du navigateur.");
    }
  }

  if (installed) {
    return (
      <p className="text-center text-sm text-muted-foreground">
        Application installée sur cet appareil.
      </p>
    );
  }

  return (
    <div className="space-y-1 text-center text-sm text-muted-foreground">
      <p>
        Pour une meilleure expérience,{" "}
        <button
          type="button"
          onClick={installApp}
          className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
        >
          téléchargez l&apos;application
          <Download className="size-4" aria-hidden />
        </button>
        .
      </p>
      {message ? <p className="text-xs">{message}</p> : null}
    </div>
  );
}

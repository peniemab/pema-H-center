"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ProfessionalLoginForm() {
  const [email, setEmail] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams({ ui_locales: "fr" });
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedEmail) {
      params.set("login_hint", normalizedEmail);
    }

    window.location.href = `/auth/login?${params.toString()}`;
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground" htmlFor="email">
          Adresse e-mail 
        </label>
        <Input
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="vous@hopital.cd"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="h-11 bg-background text-base"
        />
      </div>
      <Button type="submit" size="lg" className="h-11 w-full">
        Se connecter
        <ArrowRight className="size-4" aria-hidden />
      </Button>
    </form>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { createClient } from "@/lib/supabase/client";

export function ProfessionalLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    setError(null);
    setPending(true);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });

    setPending(false);

    if (signInError) {
      setError("E-mail ou mot de passe incorrect.");
      return;
    }

    window.location.href = "/post-login";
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
          required
        />
      </div>
      <div className="space-y-2">
        <label
          className="text-sm font-medium text-foreground"
          htmlFor="password"
        >
          Mot de passe
        </label>
        <PasswordInput
          id="password"
          autoComplete="current-password"
          placeholder="********"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="h-11 bg-background pr-10 text-base"
          required
        />
      </div>
      <Button type="submit" size="lg" className="h-11 w-full" disabled={pending}>
        {pending ? "Connexion…" : "Se connecter"}
        <ArrowRight className="size-4" aria-hidden />
      </Button>
      {error ? (
        <p className="text-center text-sm font-medium text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}

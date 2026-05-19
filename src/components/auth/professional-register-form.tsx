"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ProfessionalRegisterForm() {
  const [message, setMessage] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (password !== confirmPassword) {
      setMessage("Les deux mots de passe ne correspondent pas.");
      return;
    }

    setMessage(
      "Compte professionnel prêt à être configuré. La création réelle du compte sera branchée à l'étape backend.",
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Prénom" name="firstName" required />
        <Field label="Nom" name="lastName" required />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Field
          label="Adresse e-mail"
          name="email"
          type="email"
          placeholder="email@domain.com"
          required
        />

        <div className="space-y-2">
          <p className="text-sm font-medium">Numéro de téléphone</p>
          <div className="grid grid-cols-[5.75rem_1fr] gap-2">
            <label className="text-sm font-medium">
              <span className="sr-only">Indicatif pays</span>
              <select
                name="phoneCountryCode"
                required
                defaultValue="+243"
                className="h-10 w-full rounded-lg border border-input bg-background px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <option value="+243">🇨🇩 +243</option>
                <option value="+242">🇨🇬 +242</option>
                <option value="+250">🇷🇼 +250</option>
                <option value="+257">🇧🇮 +257</option>
                <option value="+256">🇺🇬 +256</option>
                <option value="+260">🇿🇲 +260</option>
                <option value="+244">🇦🇴 +244</option>
                <option value="+33">🇫🇷 +33</option>
                <option value="+32">🇧🇪 +32</option>
                <option value="+1">🇺🇸 +1</option>
              </select>
            </label>
            <Input
              name="phone"
              type="tel"
              placeholder="Ex : 812 345 678"
              required
              aria-label="Téléphone"
              className="h-10 bg-background"
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium">Adresse</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm font-medium">
            Commune
            <select
              name="commune"
              defaultValue=""
              className="h-10 w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="" disabled>
                Sélectionner une commune
              </option>
              <option>Bandalungwa</option>
              <option>Barumbu</option>
              <option>Bumbu</option>
              <option>Gombe</option>
              <option>Kalamu</option>
              <option>Kasa-Vubu</option>
              <option>Kimbanseke</option>
              <option>Kinshasa</option>
              <option>Kintambo</option>
              <option>Kisenso</option>
              <option>Lemba</option>
              <option>Limete</option>
              <option>Lingwala</option>
              <option>Makala</option>
              <option>Maluku</option>
              <option>Masina</option>
              <option>Matete</option>
              <option>Mont-Ngafula</option>
              <option>Ndjili</option>
              <option>Ngaba</option>
              <option>Ngaliema</option>
              <option>Ngiri-Ngiri</option>
              <option>Nsele</option>
              <option>Selembao</option>
            </select>
          </label>
          <Field label="Quartier" name="quarter" placeholder="Ex : Gare" />
          <Field
            label="Avenue et numéro"
            name="avenueAndNumber"
            placeholder="Ex : Av. Tombalbaye, n°12"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Spécialité
          <select
            name="specialty"
            className="h-10 w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            defaultValue=""
          >
            <option value="" disabled>
              Sélectionner une spécialité
            </option>
            <optgroup label="Médecine">
              <option>Médecine générale</option>
              <option>Allergologie</option>
              <option>Anesthésie-réanimation</option>
              <option>Cardiologie</option>
              <option>Dermatologie</option>
              <option>Endocrinologie</option>
              <option>Gastro-entérologie</option>
              <option>Gériatrie</option>
              <option>Hématologie</option>
              <option>Infectiologie</option>
              <option>Médecine interne</option>
              <option>Médecine d'urgence</option>
              <option>Néphrologie</option>
              <option>Neurologie</option>
              <option>Oncologie</option>
              <option>Pédiatrie</option>
              <option>Pneumologie</option>
              <option>Psychiatrie</option>
              <option>Rhumatologie</option>
            </optgroup>
            <optgroup label="Chirurgie">
              <option>Chirurgie générale</option>
              <option>Chirurgie digestive</option>
              <option>Chirurgie orthopédique</option>
              <option>Chirurgie pédiatrique</option>
              <option>Chirurgie thoracique</option>
              <option>Chirurgie urologique</option>
              <option>Chirurgie vasculaire</option>
              <option>Neurochirurgie</option>
              <option>Chirurgie plastique et reconstructrice</option>
            </optgroup>
            <optgroup label="Femme, mère et enfant">
              <option>Gynécologie-obstétrique</option>
              <option>Sage-femme</option>
              <option>Planification familiale</option>
            </optgroup>
            <optgroup label="ORL, yeux et dents">
              <option>Ophtalmologie</option>
              <option>ORL</option>
              <option>Odontologie / dentisterie</option>
              <option>Orthodontie</option>
            </optgroup>
            <optgroup label="Plateau technique">
              <option>Radiologie / imagerie médicale</option>
              <option>Biologie médicale</option>
              <option>Pharmacie hospitalière</option>
              <option>Médecine nucléaire</option>
            </optgroup>
            <optgroup label="Soins et rééducation">
              <option>Kinésithérapie</option>
              <option>Nutrition</option>
              <option>Psychologie</option>
              <option>Orthophonie</option>
              <option>Soins infirmiers</option>
            </optgroup>
            <option>Autre spécialité</option>
          </select>
        </label>

        <label className="space-y-2 text-sm font-medium">
          Fonction au sein de l&apos;hôpital
          <select
            name="professionalRole"
            className="h-10 w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            defaultValue=""
          >
            <option value="" disabled>
              Sélectionner une fonction
            </option>
            <option value="hospital_admin">Direction / propriétaire</option>
            <option value="medecin">Médecin</option>
            <option value="medecin">Chirurgien</option>
            <option value="infirmier">Infirmier / infirmière</option>
            <option value="sage_femme">Sage-femme</option>
            <option value="pharmacien">Pharmacien</option>
            <option value="technicien-labo">Technicien laboratoire</option>
            <option value="radiologue">Radiologue / imagerie</option>
            <option value="reception">Accueil / réception</option>
            <option value="caisse">Caisse / facturation</option>
            <option value="administration">Administration</option>
          </select>
        </label>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium">Rattachement à l&apos;établissement</p>
        <Field
          label="Lien ou code d'invitation"
          name="invitationToken"
          placeholder="Collez le lien reçu ou le code transmis par votre établissement"
          required
        />
        <p className="text-xs leading-relaxed text-muted-foreground">
          Ce lien permet de vérifier que votre compte doit bien être rattaché à
          un hôpital. Si vous n&apos;avez pas de lien, contactez la direction de
          votre établissement ou PEMA H-Center.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <PasswordField
          label="Mot de passe"
          name="password"
          value={password}
          onChange={setPassword}
          visible={showPassword}
          onToggleVisible={() => setShowPassword((visible) => !visible)}
        />
        <PasswordField
          label="Confirmer le mot de passe"
          name="confirmPassword"
          value={confirmPassword}
          onChange={setConfirmPassword}
          visible={showConfirmPassword}
          onToggleVisible={() =>
            setShowConfirmPassword((visible) => !visible)
          }
        />
      </div>
      <p className="-mt-2 text-xs leading-relaxed text-amber-700 dark:text-amber-300">
        Votre accès est nominatif et vos identifiants doivent rester
        confidentiels. Ne communiquez jamais votre mot de passe à d&apos;autres
        personnes.
      </p>

      <div className="space-y-3 text-xs leading-relaxed text-muted-foreground">
        <CheckboxLine required>
          Je déclare avoir pris connaissance et accepter les{" "}
          <Link href="/obtenir" className="text-primary hover:underline">
            Conditions d&apos;Utilisation des services
          </Link>
          , l&apos;Accord sur la protection des données à caractère personnel,
          la Politique de protection des données à caractère personnel, et
          j&apos;autorise PEMA H-Center à utiliser mes données pour améliorer la
          pertinence de ses communications professionnelles.
        </CheckboxLine>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        En créant votre compte, vous acceptez de recevoir des communications de
        la part de PEMA H-Center. Vous pourrez gérer vos préférences à tout
        moment depuis votre espace professionnel.
      </p>

      <Button type="submit" size="lg" className="h-11 w-full">
        Créer mon compte professionnel
        <ArrowRight className="size-4" aria-hidden />
      </Button>

      {message ? (
        <p className="text-center text-sm font-medium text-primary" role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="space-y-2 text-sm font-medium">
      {label}
      <Input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="h-10 bg-background"
      />
    </label>
  );
}

function PasswordField({
  label,
  name,
  value,
  onChange,
  visible,
  onToggleVisible,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  visible: boolean;
  onToggleVisible: () => void;
}) {
  return (
    <label className="space-y-2 text-sm font-medium">
      {label}
      <div className="relative">
        <Input
          name={name}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="********"
          required
          className="h-10 bg-background pr-10"
        />
        <button
          type="button"
          onClick={onToggleVisible}
          className="absolute inset-y-0 right-2 inline-flex items-center text-muted-foreground hover:text-foreground"
          aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
        >
          {visible ? (
            <EyeOff className="size-4" aria-hidden />
          ) : (
            <Eye className="size-4" aria-hidden />
          )}
        </button>
      </div>
    </label>
  );
}

function CheckboxLine({
  children,
  required,
}: {
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label className="flex items-start gap-2">
      <input
        type="checkbox"
        required={required}
        className="mt-1 size-4 rounded border-input accent-primary"
      />
      <span className="leading-relaxed">{children}</span>
    </label>
  );
}

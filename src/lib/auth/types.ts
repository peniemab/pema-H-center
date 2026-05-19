/** Rôles plateforme + hôpital (voir spec Option B). */
export const STAFF_ROLES = [
  "superadmin",
  "hospital_admin",
  "admin",
  "reception",
  "medecin",
  "infirmier",
  "sage_femme",
  "technicien_labo",
  "radiologue",
  "pharmacien",
  "caisse",
] as const;

export type StaffRole = (typeof STAFF_ROLES)[number];

export type StaffStatus = "pending" | "active" | "disabled";

export type HospitalStatus = "pending" | "active" | "suspended";

export type StaffRecord = {
  id: string;
  user_id: string | null;
  auth0_user_id: string | null;
  hospital_id: string | null;
  email: string;
  first_name: string | null;
  last_name: string | null;
  role: StaffRole;
  status: StaffStatus;
};

export type ResolvedStaff = {
  staff: StaffRecord;
  hospital: {
    id: string;
    name: string;
    slug: string;
    logo_url: string | null;
    status: HospitalStatus;
  } | null;
};

/** Libellés UI (formulaires, listes). */
export const STAFF_ROLE_LABELS: Record<StaffRole, string> = {
  superadmin: "Super administrateur (plateforme)",
  hospital_admin: "Propriétaire / directeur",
  admin: "Adjoint direction (suppléant)",
  reception: "Accueil / réception",
  medecin: "Médecin",
  infirmier: "Infirmier(ère) / soins",
  sage_femme: "Sage-femme",
  technicien_labo: "Technicien laboratoire",
  radiologue: "Radiologue / imagerie",
  pharmacien: "Pharmacien",
  caisse: "Caisse / facturation",
};

export function getRoleHomePath(role: StaffRole): string {
  if (role === "superadmin") {
    return "/platform";
  }
  if (role === "hospital_admin" || role === "admin") {
    return "/hospital";
  }
  return "/app";
}

export function isHospitalRole(role: StaffRole): boolean {
  return role !== "superadmin";
}

/** Propriétaire : créé uniquement via onboarding (lien superadmin). */
export const HOSPITAL_OWNER_ROLE = "hospital_admin" as const satisfies StaffRole;

/** Espace direction /hospital (propriétaire + adjoint). */
export const HOSPITAL_DIRECTION_ROLES: StaffRole[] = [
  "hospital_admin",
  "admin",
];

/** Personnel invitable sur /hospital/team (inclut l'adjoint admin). */
export const INVITABLE_ROLES = [
  "admin",
  "reception",
  "medecin",
  "infirmier",
  "sage_femme",
  "technicien_labo",
  "radiologue",
  "pharmacien",
  "caisse",
] as const satisfies readonly StaffRole[];

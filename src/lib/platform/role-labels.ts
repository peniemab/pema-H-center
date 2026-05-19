import type { StaffRole } from "@/lib/auth/types";

const labels: Partial<Record<StaffRole, string>> = {
  hospital_admin: "Directeur",
  admin: "Adjoint direction",
  reception: "Accueil",
  medecin: "Médecin",
  infirmier: "Infirmier",
  technicien_labo: "Technicien labo",
  radiologue: "Radiologue",
  pharmacien: "Pharmacien",
  caisse: "Caisse",
};

export function staffRoleLabel(role: StaffRole): string {
  return labels[role] ?? role;
}

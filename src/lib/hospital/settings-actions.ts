"use server";

import { revalidatePath } from "next/cache";
import { requireHospitalDirection } from "@/lib/auth/require-role";
import { updateHospitalSettings } from "@/lib/db/hospitals";

export type UpdateHospitalSettingsState =
  | { ok: true; message: string }
  | { ok: false; error: string }
  | null;

function readString(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

export async function updateHospitalSettingsAction(
  _previousState: UpdateHospitalSettingsState,
  formData: FormData,
): Promise<UpdateHospitalSettingsState> {
  try {
    const resolved = await requireHospitalDirection();
    const hospitalId = resolved.staff.hospital_id;

    if (!hospitalId) {
      return { ok: false, error: "Aucun hôpital rattaché à votre compte." };
    }

    const name = readString(formData, "name");
    const email = readString(formData, "email");

    if (!name) {
      return { ok: false, error: "Le nom officiel est requis." };
    }
    if (email && !email.includes("@")) {
      return { ok: false, error: "L'adresse e-mail de l'hôpital est invalide." };
    }

    await updateHospitalSettings(hospitalId, {
      name,
      displayName: readString(formData, "displayName"),
      logoUrl: readString(formData, "logoUrl"),
      phone: readString(formData, "phone"),
      email,
      commune: readString(formData, "commune"),
      quarter: readString(formData, "quarter"),
      avenueAndNumber: readString(formData, "avenueAndNumber"),
      rccm: readString(formData, "rccm"),
      taxNumber: readString(formData, "taxNumber"),
      nationalIdentification: readString(formData, "nationalIdentification"),
      description: readString(formData, "description"),
    });

    revalidatePath("/hospital");
    revalidatePath("/hospital/parametres");

    return { ok: true, message: "Les paramètres de l'hôpital sont sauvegardés." };
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error
          ? error.message
          : "Impossible de sauvegarder les paramètres.",
    };
  }
}

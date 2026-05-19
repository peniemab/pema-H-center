import { redirect } from "next/navigation";
import { HospitalOnboardingForm } from "@/components/onboarding/hospital-onboarding-form";
import { OnboardingResumeStep } from "@/components/onboarding/onboarding-resume-step";
import { OnboardingSessionNotice } from "@/components/onboarding/onboarding-session-notice";
import { isPlatformSuperadminEmail } from "@/lib/auth/platform-superadmin";
import { auth0 } from "@/lib/auth0";
import {
  getOnboardingTokenByRaw,
  getValidOnboardingByRawToken,
} from "@/lib/db/onboarding";

type PageProps = {
  params: Promise<{ token: string }>;
};

export default async function HospitalOnboardingPage({ params }: PageProps) {
  const { token } = await params;
  const session = await auth0.getSession();

  if (!session?.user) {
    redirect(`/onboarding/hospital/${token}/start`);
  }

  const valid = await getValidOnboardingByRawToken(token);
  const row = valid ?? (await getOnboardingTokenByRaw(token));

  if (!row) {
    redirect("/auth/error?code=invalid");
  }

  if (row.used_at) {
    redirect("/auth/error?code=invalid");
  }

  if (row.submitted_at) {
    return (
      <div className="flex min-h-full flex-1 flex-col items-center justify-center p-6">
        <OnboardingResumeStep
          token={token}
          hospitalName={row.draft_hospital_name}
          slug={row.draft_slug}
          directorEmail={row.draft_email ?? session.user.email ?? null}
          linkExpired={!valid}
        />
      </div>
    );
  }

  const email = session.user.email ?? "";
  const firstName = session.user.given_name ?? "";
  const lastName = session.user.family_name ?? "";

  const onboardingPath = `/onboarding/hospital/${token}`;
  const showSuperadminWarning =
    email.length > 0 && isPlatformSuperadminEmail(email);

  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center gap-4 p-6">
      {showSuperadminWarning ? (
        <OnboardingSessionNotice onboardingPath={onboardingPath} />
      ) : null}
      <HospitalOnboardingForm
        token={token}
        userEmail={email}
        defaultFirstName={firstName}
        defaultLastName={lastName}
      />
    </div>
  );
}

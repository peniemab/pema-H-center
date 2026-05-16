import Link from "next/link";
import { redirect } from "next/navigation";
import { authLoginUrl, brand } from "@/lib/brand";
import { auth0 } from "@/lib/auth0";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function EntryPage() {
  const session = await auth0.getSession();

  if (session?.user) {
    redirect("/app");
  }

  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center p-6">
      <Card className="w-full max-w-md border-border shadow-md">
        <CardHeader className="flex flex-col items-center gap-4 text-center">
          <div
            className="flex size-14 items-center justify-center rounded-xl bg-primary text-xl font-bold text-primary-foreground"
            aria-hidden
          >
            {brand.shortName.charAt(0)}
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              {brand.productLabel}
            </p>
            <CardTitle className="text-2xl">{brand.texts.entryTitle}</CardTitle>
            <CardDescription className="text-base">
              {brand.texts.entrySubtitle}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Link
            href={authLoginUrl}
            className={cn(buttonVariants({ size: "lg" }), "w-full")}
          >
            {brand.texts.loginButton}
          </Link>
          <p className="text-center text-xs text-muted-foreground">
            {brand.slogan}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

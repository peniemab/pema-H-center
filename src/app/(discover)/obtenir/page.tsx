import Link from "next/link";
import { brand } from "@/lib/brand";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

/** Placeholder — le parcours « Obtenir » sera défini ensuite. */
export default function ObtenirPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center p-4 sm:p-6">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>{brand.texts.obtainAccessButton}</CardTitle>
          <CardDescription>
            Cette étape sera configurée prochainement. En attendant, parcourez
            les modules depuis le menu ou connectez-vous si vous avez déjà un
            compte.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
            Retour à l&apos;aperçu
          </Link>
        </CardContent>
      </Card>
    </main>
  );
}

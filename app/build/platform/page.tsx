import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { PlatformQuiz } from "@/components/platform-quiz";

export const metadata: Metadata = {
  title: "iOS, Android or Web? Take the platform quiz",
  description: "Eight questions, about two minutes. Find the best place to launch your first product, with a practical next step based on your answers.",
};

export default async function PlatformPage() {
  const host = (await headers()).get("host") ?? "";
  return (
    <main className="min-h-svh px-6 pb-8 pt-5 sm:px-8 sm:pt-7">
      <div className="mx-auto max-w-5xl">
        <nav aria-label="Quiz navigation">
          <Link href={host.startsWith("build.") ? "/" : "/build"} className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"><ChevronLeft className="h-4 w-4" /> Back to episodes</Link>
        </nav>
        <PlatformQuiz />
      </div>
    </main>
  );
}

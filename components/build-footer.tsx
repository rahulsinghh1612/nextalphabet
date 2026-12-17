"use client";

import { usePathname } from "next/navigation";
import { founder } from "@/lib/constants";

export function BuildFooter() {
  const pathname = usePathname();
  // Support both the main-site route and the Build subdomain rewrite.
  if (pathname === "/build/platform" || pathname === "/platform") return null;

  return (
    <footer className="px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <a href={founder.twitter} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">
          By {founder.name}
        </a>
        <a href={founder.twitter} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">
          {founder.twitterHandle}
        </a>
      </div>
    </footer>
  );
}

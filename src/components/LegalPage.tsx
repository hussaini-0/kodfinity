import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Label } from "./ui";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-28">
      <Label>Legal</Label>
      <h1 className="mt-6 text-5xl font-medium tracking-[-0.045em] sm:text-6xl">{title}</h1>
      <p className="mt-4 font-mono text-xs text-muted">Last updated: {site.legalUpdated}</p>
      <div className="mt-12 space-y-8 leading-7 text-text/80 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-medium [&_h2]:tracking-[-0.015em] [&_h2]:text-text [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
        {children}
      </div>
    </section>
  );
}

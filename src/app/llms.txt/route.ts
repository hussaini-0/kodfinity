import { services, site } from "@/lib/site";
import { packages } from "@/lib/packages";

// /llms.txt: a plain-text summary of the site for AI assistants (see llmstxt.org).
// Built from the same data as the pages, so it never goes out of date.
export function GET() {
  const u = (path: string) => `${site.url}${path}`;
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `Contact: ${site.email}. Last updated: ${site.updated}.`,
    "",
    "## Services",
    "",
    ...services.map((s) => `- [${s.title}](${u(`/services/${s.slug}`)}): ${s.short}`),
    "",
    "## Packages",
    "",
    ...services.map(
      (s) =>
        `- [${s.title} packages](${u(`/packages?service=${s.slug}`)}): ${(packages[s.slug] ?? []).map((p) => p.name).join(", ")}`,
    ),
    "",
    "## Company",
    "",
    `- [About](${u("/about")}): who we are, mission and vision`,
    `- [Our Approach](${u("/approach")}): how projects run, from discovery to support`,
    `- [Contact](${u("/contact")}): start a project or book a free consultation`,
    "",
    "## Optional",
    "",
    `- [Privacy Policy](${u("/privacy")})`,
    `- [Terms & Conditions](${u("/terms")})`,
    `- [Cookie Policy](${u("/cookies")})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

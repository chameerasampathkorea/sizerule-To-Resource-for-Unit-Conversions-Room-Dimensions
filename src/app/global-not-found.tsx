import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { NotFoundContent } from "@/components/NotFoundContent";
import { buildRootMetadata, siteViewport } from "@/lib/siteMetadata";

export const viewport = siteViewport;
export const metadata: Metadata = {
  ...buildRootMetadata("en"),
  title: "Page Not Found | SizeRule",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <SiteShell lang="en">
      <NotFoundContent />
    </SiteShell>
  );
}

import { SiteShell } from "@/components/SiteShell";
import { buildRootMetadata, siteViewport } from "@/lib/siteMetadata";

export const viewport = siteViewport;
export const metadata = buildRootMetadata("en");

export default function ENRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteShell lang="en">{children}</SiteShell>;
}

import { SiteShell } from "@/components/SiteShell";
import { buildRootMetadata, siteViewport } from "@/lib/siteMetadata";

export const viewport = siteViewport;
export const metadata = buildRootMetadata("pt");

export default function PTRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteShell lang="pt">{children}</SiteShell>;
}

import { SiteShell } from "@/components/SiteShell";
import { buildRootMetadata, siteViewport } from "@/lib/siteMetadata";

export const viewport = siteViewport;
export const metadata = buildRootMetadata("de");

export default function DERootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteShell lang="de">{children}</SiteShell>;
}

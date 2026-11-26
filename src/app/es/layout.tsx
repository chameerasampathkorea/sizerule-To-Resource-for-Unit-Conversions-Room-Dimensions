import { SiteShell } from "@/components/SiteShell";
import { buildRootMetadata, siteViewport } from "@/lib/siteMetadata";

export const viewport = siteViewport;
export const metadata = buildRootMetadata("es");

export default function ESRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteShell lang="es">{children}</SiteShell>;
}

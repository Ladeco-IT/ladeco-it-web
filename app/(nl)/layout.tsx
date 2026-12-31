import "../globals.css";
import SiteDocument from "@/components/SiteDocument";
import { siteMetadata } from "@/lib/pages";

export const metadata = siteMetadata;

// Render per request: the contact form reads the query string on the server.
export const dynamic = "force-dynamic";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument lang="nl">{children}</SiteDocument>;
}

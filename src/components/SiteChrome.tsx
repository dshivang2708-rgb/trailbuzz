import { useEffect, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";
import { JoinWhatsApp } from "./JoinWhatsApp";
import { PushPrompt } from "./PushPrompt";
import { trackPageVisit } from "@/lib/public-data";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    trackPageVisit(pathname);
  }, [pathname]);

  if (isAdmin) return <>{children}</>;

  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <JoinWhatsApp />
      <Footer />
      <WhatsAppButton />
      <PushPrompt />
    </>
  );
}

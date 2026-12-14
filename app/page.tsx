import { Closing } from "./_components/landing/closing";
import { Credit } from "./_components/landing/credit";
import { Features } from "./_components/landing/features";
import { Hero } from "./_components/landing/hero";
import { OpenSource } from "./_components/landing/open-source";
import { Plans } from "./_components/landing/plans";
import { Problem } from "./_components/landing/problem";
import { SiteFooter } from "./_components/landing/site-footer";
import { SiteHeader } from "./_components/landing/site-header";
import { WaitlistDialog } from "./_components/waitlist/waitlist-dialog";

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Problem />
        <Features />
        <Credit />
        <OpenSource />
        <Plans />
        <Closing />
      </main>
      <SiteFooter />
      <WaitlistDialog />
    </div>
  );
}

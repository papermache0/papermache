import { Closing } from "./_components/landing/closing";
import { Credit } from "./_components/landing/credit";
import { Features } from "./_components/landing/features";
import { Hero } from "./_components/landing/hero";
import { OpenSource } from "./_components/landing/open-source";
import { Plans } from "./_components/landing/plans";
import { Problem } from "./_components/landing/problem";
import { SiteFooter } from "./_components/landing/site-footer";
import { SiteHeader } from "./_components/landing/site-header";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-screen max-w-[1120px] flex-col px-6 md:px-16">
      <SiteHeader />
      <main>
        <Hero />
        <Problem />
        <Features />
        <Credit />
        <OpenSource />
        <Plans />
        <Closing />
      </main>
      <SiteFooter />
    </div>
  );
}

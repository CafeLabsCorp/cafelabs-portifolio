import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/layout/hero";
import { Manifesto } from "@/components/layout/manifesto";
import { BentoGrid } from "@/components/layout/bento-grid";
import { Setores } from "@/components/layout/setores";
import { Figures } from "@/components/ui/figures";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <main>
        <Hero />
        <Manifesto />
        <BentoGrid />
        <Setores />
      </main>
      <Figures />
    </>
  );
}

import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Vibecoding } from "@/components/sections/Vibecoding";
import { Work } from "@/components/sections/Work";
import { Tech } from "@/components/sections/Tech";
import { Music } from "@/components/sections/Music";
import { Contact } from "@/components/sections/Contact";

/**
 * Six sections, in the order someone actually needs them: who, how, what,
 * with what, the other half, and how to reach him.
 */
export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <>
      <Hero dict={dict} />
      <About dict={dict} />
      <Vibecoding dict={dict} />
      <Work dict={dict} locale={locale} />
      <Tech dict={dict} />
      <Music dict={dict} />
      <Contact dict={dict} />
    </>
  );
}

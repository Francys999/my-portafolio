import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Vibecoding } from "@/components/sections/Vibecoding";
import { Work } from "@/components/sections/Work";
import { Tech } from "@/components/sections/Tech";
import { Contact } from "@/components/sections/Contact";

/**
 * Five sections, in the order someone actually needs them: who, how, what,
 * with what, and how to reach him.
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
      <Contact dict={dict} />
    </>
  );
}

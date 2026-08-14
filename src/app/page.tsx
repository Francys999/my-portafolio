import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Vibecoding } from "@/components/sections/Vibecoding";
import { Work } from "@/components/sections/Work";
import { Sport } from "@/components/sections/Sport";
import { Creative } from "@/components/sections/Creative";
import { Stack } from "@/components/sections/Stack";
import { Contact } from "@/components/sections/Contact";

/**
 * One continuous document, in order.
 *
 * A person isn't a set of tabs — the argument only lands if you read the
 * chapters in sequence: who he is, how he works, what he's built, where it's
 * going, and the other half of the same instinct.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Vibecoding />
      <Work />
      <Sport />
      <Creative />
      <Stack />
      <Contact />
    </>
  );
}

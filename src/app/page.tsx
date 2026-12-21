import { Hero } from "@/components/sections/hero";
import { Programme } from "@/components/sections/programme";
import { Examples } from "@/components/sections/examples";
import { Advisory } from "@/components/sections/advisory";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <Programme />
      <Examples />
      <Advisory />
      <About />
      <Contact />
    </main>
  );
}

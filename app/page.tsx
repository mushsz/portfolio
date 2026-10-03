import { About } from "@/components/sections/about";
import { AiWorkflow } from "@/components/sections/ai-workflow";
import { Beyond } from "@/components/sections/beyond";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Method } from "@/components/sections/method";
import { ProofOfWork } from "@/components/sections/proof-of-work";
import { Stack } from "@/components/sections/stack";
import { TechStrip } from "@/components/sections/tech-strip";
import { Work } from "@/components/sections/work";
import { Assistant } from "@/components/site/assistant";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TechStrip />
        <Work />
        <Beyond />
        <Method />
        <AiWorkflow />
        <About />
        <Experience />
        <Stack />
        <ProofOfWork />
        <Contact />
      </main>
      <Footer />
      <Assistant />
    </>
  );
}

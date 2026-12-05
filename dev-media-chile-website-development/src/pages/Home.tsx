import { Hero } from "../components/Hero";
import { Marquee } from "../components/Marquee";
import { TechStack } from "../components/TechStack";
import { Services } from "../components/Services";
import { Portfolio } from "../components/Portfolio";
import { WhyUs } from "../components/WhyUs";
import { CtaBanner } from "../components/CtaBanner";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <TechStack />
      <Services />
      <Portfolio />
      <WhyUs />
      <CtaBanner />
    </>
  );
}

import { Hero } from "@/components/home/Hero";
import { Looks } from "@/components/home/Looks";
import { PlannerTeaser } from "@/components/home/PlannerTeaser";
import { Reviews } from "@/components/home/Reviews";
import { Ribbon } from "@/components/home/Ribbon";
import { Services } from "@/components/home/Services";
import { Steps } from "@/components/home/Steps";
import { Visit } from "@/components/home/Visit";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Ribbon />
      <Services />
      <PlannerTeaser />
      <Looks />
      <Steps />
      <Reviews />
      <Visit />
    </main>
  );
}

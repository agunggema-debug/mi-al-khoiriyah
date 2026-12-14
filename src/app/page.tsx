import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Hero />
      <Stats />
      <WhyChooseUs />
    </div>
  );
}

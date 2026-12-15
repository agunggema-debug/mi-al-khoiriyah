import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { PrincipalAndTeachers } from "@/components/sections/PrincipalAndTeachers";
import { ProgramAndNewsPreview } from "@/components/sections/ProgramAndNewsPreview";
import { TestimonialsAndFaq } from "@/components/sections/TestimonialsAndFaq";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Hero />
      <Stats />
      <WhyChooseUs />
      <PrincipalAndTeachers />
      <ProgramAndNewsPreview />
      <TestimonialsAndFaq />
    </div>
  );
}

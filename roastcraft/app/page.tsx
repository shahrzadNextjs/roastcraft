import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import WhyRoastCraft from "@/components/WhyRoastCraft";
import NOTE from "@/components/Note";
import { Notes } from "@/data/Notes";

export default function Home() {
  return (
    <>
      <Hero
        image="/home.jpg"
        label="SMALL-BATCH ROASTERY"
        title="Crafted Coffee, Roasted Daily"
        description="Small-batch specialty espresso and filter coffee sourced directly from independent farms."
      />

      <div className="-mt-10 relative z-20">
        <Stats />
      </div>

      <WhyRoastCraft />
      <NOTE {...Notes.home} />
    </>
  );
}

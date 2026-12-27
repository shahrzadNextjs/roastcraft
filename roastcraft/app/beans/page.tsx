import Hero from "@/components/Hero";
import CoffeeLots from "@/components/CoffeeLots";
import Note from "@/components/Note";
import { Notes } from "@/data/Notes";

export default function BeansPage() {
  return (
    <main className="min-h-screen bg-[#0b0907]">
      <Hero
        image="/beans.jpg"
        label="CURRENT HARVEST"
        title={"Single-Origin\nHarvests"}
        description="Traceable lots from Ethiopia, Colombia, and Guatemala — selected for sweetness and clarity."
        height="480px"
      />

      <CoffeeLots />
      <Note {...Notes.beans} />
    </main>
  );
}

import Hero from "@/components/Hero";
import RoastingProcess from "@/components/RoastingProcess";
import RoastingStats from "@/components/RoastingStats";

export default function RoastingPage() {
  return (
    <main className="min-h-screen bg-[#0b0907]">
      <Hero
        image="/roasting.jpg"
        label="OUR CRAFT"
        title={"Small-Batch\nPrecision"}
        description="Every drum roast is profiled by hand to bring out each origin's natural aroma and depth."
        height="480px"
      />

      <RoastingProcess />
      <RoastingStats />
    </main>
  );
}

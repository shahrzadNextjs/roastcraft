import Hero from "@/components/Hero";
import CafeLocations from "@/components/CafeLocations";
import SignatureDrinks from "@/components/SignatureDrinks";

export default function CafesPage() {
  return (
    <main className="min-h-screen bg-[#0b0907]">
      <Hero
        image="/cafes.jpg"
        label="OUR SPACES"
        title={"Warm Spaces,\nSlow Mornings"}
        description="Three neighborhood cafés built around natural oak, quiet acoustics, and a dedicated slow-bar counter for unhurried coffee."
        height="480px"
      />

      <CafeLocations />
      <SignatureDrinks />
    </main>
  );
}

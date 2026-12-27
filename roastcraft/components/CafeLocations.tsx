import { cafeLocations } from "@/data/cafes";
import CafeLocationCard from "@/components/CafeLocationCard";

export default function CafeLocations() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10">
        <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-amber-500">
          LOCATIONS
        </p>

        <h2 className="mb-4 text-3xl font-semibold text-white">
          Three Neighborhood Cafés
        </h2>

        <p className="max-w-2xl text-sm leading-7 text-gray-400">
          Designed with natural oak, quiet acoustics, and dedicated slow-bar
          counters for unhurried coffee.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {cafeLocations.map((cafe) => (
          <CafeLocationCard key={cafe.name} cafe={cafe} />
        ))}
      </div>
    </section>
  );
}

import { coffees } from "@/data/coffee";
import CoffeeCard from "@/components/CoffeeCard";

export default function CoffeeLots() {
  return (
    <section className="px-6 py-16 md:px-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-amber-500">
          SEASONAL LINEUP
        </p>

        <h2 className="mb-4 text-3xl font-bold text-white">
          Our Current Coffee Lots
        </h2>

        <p className="mb-10 max-w-xl text-sm leading-6 text-gray-400">
          Whole bean 340g bags, roasted to order every week and stamped with
          origin details.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {coffees.map((coffee) => (
            <CoffeeCard key={coffee.name} coffee={coffee} />
          ))}
        </div>
      </div>
    </section>
  );
}

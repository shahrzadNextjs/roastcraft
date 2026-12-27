import { roastingStats } from "@/data/roasting";

export default function RoastingStats() {
  return (
    <section className="px-6 pb-16 md:px-16">
      <div className="mx-auto grid max-w-7xl grid-cols-2 overflow-hidden rounded-xl border border-white/5 bg-[#1c1b19] md:grid-cols-4">
        {roastingStats.map((stat) => (
          <div
            key={stat.label}
            className="border-r border-white/5 px-4 py-8 text-center last:border-r-0"
          >
            <p className="mb-2 text-3xl font-bold text-amber-500">
              {stat.value}
            </p>

            <p className="text-xs text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

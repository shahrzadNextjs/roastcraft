const stats = [
  { value: "12+", label: "Direct-Trade Partner Farms" },
  { value: "48h", label: "Roast-to-Door Freshness" },
  { value: "3", label: "Neighborhood Cafés" },
  { value: "92+", label: "Average Cupping Score" },
];

export default function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-6">
      <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-white/10 bg-[#1c1b19] md:grid-cols-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className="border-r border-white/10 px-4 py-8 text-center last:border-r-0"
          >
            <h2 className="text-3xl font-bold text-amber-500">{item.value}</h2>
            <p className="mt-2 text-xs text-gray-400">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

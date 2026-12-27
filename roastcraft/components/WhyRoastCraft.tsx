const features = [
  {
    number: "01",
    title: "Direct Trade",
    description:
      "We work year-round with family-owned growers, paying above fair-trade minimums for seasonal microlots.",
    label: "100% Traceable Origins",
  },
  {
    number: "02",
    title: "Small-Batch Roasting",
    description:
      "Every 15 kg batch is monitored by temperature, airflow, and aroma to preserve delicate floral and cocoa notes.",
    label: "15 kg Cast-Iron Drum",
  },
  {
    number: "03",
    title: "Peak Freshness",
    description:
      "Beans are nitrogen-sealed within hours of cooling and stamped with their exact roast date before dispatch.",
    label: "Roasted Every Tuesday",
  },
];

export default function WhyRoastCraft() {
  return (
    <section className="px-6 py-16 md:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-amber-500">
            WHY ROASTCRAFT
          </p>

          <h2 className="mb-4 text-3xl font-bold text-white">
            Every Cup Starts With Craft
          </h2>

          <p className="mx-auto max-w-xl text-sm leading-6 text-gray-400">
            We combine transparent farm partnerships with precision drum
            roasting so every bag tastes extraordinary.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.number}
              className="rounded-xl border border-white/5 bg-[#1c1b19] p-6"
            >
              <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-lg border border-amber-700/50 bg-amber-900/20 text-xs font-semibold text-amber-500">
                {feature.number}
              </div>

              <h3 className="mb-3 text-lg font-semibold text-white">
                {feature.title}
              </h3>

              <p className="mb-5 text-sm leading-6 text-gray-400">
                {feature.description}
              </p>

              <p className="text-xs font-semibold text-amber-500">
                {feature.label}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

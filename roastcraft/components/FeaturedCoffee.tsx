const coffees = [
  {
    name: "Ethiopia Yirgacheffe",
    origin: "Ethiopia",
    flavor: "Floral · Citrus · Tea-like",
    image: "/lot-ethiopia.jpg",
  },
  {
    name: "Colombia Supremo",
    origin: "Colombia",
    flavor: "Caramel · Chocolate · Nutty",
    image: "/lot-colombia.jpg",
  },
  {
    name: "Guatemala Antigua",
    origin: "Guatemala",
    flavor: "Cocoa · Spice · Sweet",
    image: "/lot-guatemala.jpg",
  },
];

export default function FeaturedCoffee() {
  return (
    <section className="px-6 py-24 md:px-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-sm tracking-[0.3em] text-amber-500">
          OUR SELECTION
        </p>

        <h2 className="mb-12 text-4xl font-bold text-white">
          Exceptional Coffee Lots
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {coffees.map((coffee) => (
            <div
              key={coffee.name}
              className="overflow-hidden rounded-xl border border-white/10 bg-[#211812]"
            >
              <img
                src={coffee.image}
                alt={coffee.name}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <p className="mb-2 text-sm text-amber-500">{coffee.origin}</p>

                <h3 className="mb-3 text-xl font-semibold text-white">
                  {coffee.name}
                </h3>

                <p className="text-sm text-gray-400">{coffee.flavor}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

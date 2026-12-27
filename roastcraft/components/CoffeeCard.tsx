type Coffee = {
  roast: string;
  origin: string;
  name: string;
  description: string;
  flavors: string[];
  price: string;
  score: string;
  image: string;
};

export default function CoffeeCard({ coffee }: { coffee: Coffee }) {
  return (
    <article className="overflow-hidden rounded-xl border border-white/5 bg-[#1c1b19]">
      <div className="relative">
        <img
          src={coffee.image}
          alt={coffee.name}
          className="h-44 w-full object-cover"
        />

        <span className="absolute left-3 top-3 rounded-full border border-amber-700/40 bg-black/70 px-3 py-1 text-xs text-amber-500">
          {coffee.roast}
        </span>
      </div>

      <div className="p-5">
        <p className="mb-2 text-xs font-semibold tracking-wide text-amber-500">
          {coffee.origin}
        </p>

        <h3 className="mb-3 text-lg font-semibold text-white">{coffee.name}</h3>

        <p className="mb-4 text-xs leading-5 text-gray-400">
          {coffee.description}
        </p>

        <div className="mb-5 flex flex-wrap gap-2">
          {coffee.flavors.map((flavor) => (
            <span
              key={flavor}
              className="rounded bg-[#302a26] px-2 py-1 text-xs text-gray-300"
            >
              {flavor}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-4">
          <p className="text-sm font-semibold text-white">
            {coffee.price}
            <span className="ml-1 text-xs text-gray-500">/ 340g</span>
          </p>

          <p className="text-xs font-semibold text-amber-500">{coffee.score}</p>
        </div>
      </div>
    </article>
  );
}

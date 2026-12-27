import { signatureDrinks } from "@/data/cafes";

export default function SignatureDrinks() {
  return (
    <section className="px-6 pb-16 md:px-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-amber-500">
          BEHIND THE BAR
        </p>

        <h2 className="mb-8 text-3xl font-bold text-white">Signature Drinks</h2>

        <div className="grid gap-5 md:grid-cols-3">
          {signatureDrinks.map((drink) => (
            <article
              key={drink.name}
              className="rounded-xl border border-white/5 bg-[#1c1b19] p-6"
            >
              <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-lg border border-amber-700/40 bg-amber-900/20 text-sm text-amber-500">
                {drink.icon}
              </div>

              <h3 className="mb-3 text-base font-semibold text-white">
                {drink.name}
              </h3>

              <p className="mb-4 text-sm leading-6 text-gray-400">
                {drink.description}
              </p>

              <p className="text-xs font-semibold text-amber-500">
                {drink.price}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

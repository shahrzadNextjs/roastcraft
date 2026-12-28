export default function RoastingPreview() {
  return (
    <section className="px-6 py-24 md:px-16">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div>
          <p className="mb-4 text-sm tracking-[0.3em] text-amber-500">
            THE ART OF ROASTING
          </p>

          <h2 className="mb-6 text-4xl font-bold leading-tight text-white">
            Every Bean Has
            <br />
            Its Perfect Roast
          </h2>

          <p className="mb-8 leading-8 text-gray-400">
            We carefully roast every batch to bring out the unique character,
            aroma, and flavor of each coffee bean. Our approach combines
            precision, patience, and passion to create an exceptional cup every
            time.
          </p>

          <a
            href="/roasting"
            className="inline-block border border-amber-600 px-8 py-3 text-amber-500 transition hover:bg-amber-600 hover:text-white"
          >
            Discover Our Process
          </a>
        </div>

        <div className="overflow-hidden rounded-xl">
          <img
            src="/roasting.jpg"
            alt="Coffee roasting process"
            className="h-[400px] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

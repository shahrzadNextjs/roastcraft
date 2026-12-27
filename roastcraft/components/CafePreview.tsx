export default function CafePreview() {
  return (
    <section className="px-6 py-24 md:px-16">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#2b1d14]">
        <div className="grid md:grid-cols-2">
          <div className="p-10 md:p-16">
            <p className="mb-4 text-sm tracking-[0.3em] text-amber-500">
              FIND YOUR PLACE
            </p>

            <h2 className="mb-6 text-4xl font-bold text-white">
              Coffee Is Better Together
            </h2>

            <p className="mb-8 leading-8 text-gray-400">
              Discover our neighborhood cafés, where carefully crafted coffee
              meets warm spaces and meaningful conversations.
            </p>

            <a
              href="/cafes"
              className="inline-block bg-amber-600 px-8 py-3 text-white transition hover:bg-amber-700"
            >
              Explore Our Cafés
            </a>
          </div>

          <img
            src="/cafes.jpg"
            alt="RoastCraft neighborhood café"
            className="h-80 w-full object-cover md:h-full"
          />
        </div>
      </div>
    </section>
  );
}

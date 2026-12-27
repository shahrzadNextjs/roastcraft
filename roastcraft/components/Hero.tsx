type HeroProps = {
  image: string;
  label: string;
  title: string;
  description: string;
  height?: string;
  overlay?: string;
};

const Hero = ({
  image,
  label,
  title,
  description,
  height = "520px",
  overlay = "linear-gradient(90deg, #0b0907 0%, rgba(11,9,7,0.9) 35%, rgba(11,9,7,0.15) 100%)",
}: HeroProps) => {
  return (
    <section
      className="relative flex items-center bg-cover bg-center px-6 md:px-16"
      style={{
        minHeight: height,
        backgroundImage: `${overlay}, url('${image}')`,
      }}
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="max-w-xl">
          <span className="mb-6 inline-block rounded-full border border-amber-700/40 bg-amber-900/20 px-4 py-1 text-xs font-semibold tracking-wider text-amber-500">
            {label}
          </span>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-5xl">
            {title}
          </h1>

          <p className="max-w-lg text-sm leading-7 text-gray-300 md:text-base">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;

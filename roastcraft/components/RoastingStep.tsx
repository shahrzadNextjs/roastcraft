type RoastingStepProps = {
  number: string;
  label: string;
  title: string;
  description: string;
};

export default function RoastingStep({
  number,
  label,
  title,
  description,
}: RoastingStepProps) {
  return (
    <article className="flex gap-5 rounded-xl border border-white/5 bg-[#1c1b19] p-6">
      <span className="text-2xl font-bold text-amber-500">{number}</span>

      <div>
        <p className="mb-2 text-xs font-semibold tracking-wider text-amber-500">
          {label}
        </p>

        <h3 className="mb-2 text-base font-semibold text-white">{title}</h3>

        <p className="text-sm leading-6 text-gray-400">{description}</p>
      </div>
    </article>
  );
}

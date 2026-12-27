import { roastingSteps } from "@/data/roasting";
import RoastingStep from "@/components/RoastingStep";

export default function RoastingProcess() {
  return (
    <section className="px-6 py-16 md:px-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-amber-500">
          THE PROCESS
        </p>

        <h2 className="mb-3 text-3xl font-bold text-white">
          From Green Bean to Cup
        </h2>

        <p className="mb-8 max-w-xl text-sm leading-6 text-gray-400">
          Each origin demands its own heat curve, airflow balance, and rest
          window before it hits your grinder.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          {roastingSteps.map((step) => (
            <RoastingStep key={step.number} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
}

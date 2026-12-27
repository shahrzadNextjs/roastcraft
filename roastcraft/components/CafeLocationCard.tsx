import Card from "@/components/Card";

type CafeLocation = {
  label: string;
  name: string;
  address: string;
  city: string;
  features: string[];
  hours: string;
};

export default function CafeLocationCard({ cafe }: { cafe: CafeLocation }) {
  return (
    <Card>
      <p className="mb-4 text-xs font-semibold tracking-wider text-amber-500">
        {cafe.label}
      </p>

      <h3 className="mb-3 text-base font-semibold text-white">{cafe.name}</h3>

      <p className="text-xs leading-5 text-gray-300">{cafe.address}</p>

      <p className="mb-4 text-xs leading-5 text-gray-300">{cafe.city}</p>

      <div className="mb-4 flex flex-wrap gap-2">
        {cafe.features.map((feature) => (
          <span
            key={feature}
            className="rounded bg-[#302a26] px-2 py-1 text-xs text-gray-300"
          >
            {feature}
          </span>
        ))}
      </div>

      <div className="border-t border-white/10 pt-4">
        <p className="text-xs text-gray-400">{cafe.hours}</p>
      </div>
    </Card>
  );
}

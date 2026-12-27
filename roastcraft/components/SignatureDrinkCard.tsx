import Card from "@/components/Card";

type SignatureDrink = {
  icon: string;
  name: string;
  description: string;
  price: string;
};

export default function SignatureDrinkCard({
  drink,
}: {
  drink: SignatureDrink;
}) {
  return (
    <Card>
      <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-lg border border-amber-700/40 bg-amber-900/20 text-sm text-amber-500">
        {drink.icon}
      </div>

      <h3 className="mb-3 text-base font-semibold text-white">{drink.name}</h3>

      <p className="mb-4 text-sm leading-6 text-gray-400">
        {drink.description}
      </p>

      <p className="text-xs font-semibold text-amber-500">{drink.price}</p>
    </Card>
  );
}

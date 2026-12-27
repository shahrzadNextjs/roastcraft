import Link from "next/link";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#090807] text-gray-400">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <Link href="/" className="text-xl font-bold text-white">
            Roast<span className="text-amber-500">Craft</span>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-6">
            Small-batch specialty coffee roasted in-house and served across
            three neighborhood cafés.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold tracking-widest text-white">
            EXPLORE
          </h3>

          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-amber-500">
                Home
              </Link>
            </li>
            <li>
              <Link href="/beans" className="hover:text-amber-500">
                Single-Origin Beans
              </Link>
            </li>
            <li>
              <Link href="/roasting" className="hover:text-amber-500">
                Roasting Process
              </Link>
            </li>
            <li>
              <Link href="/cafes" className="hover:text-amber-500">
                Neighborhood Cafés
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold tracking-widest text-white">
            HOURS
          </h3>

          <ul className="space-y-2 text-sm">
            <li>Mon – Fri: 7:00 AM – 6:00 PM</li>
            <li>Sat – Sun: 8:00 AM – 5:00 PM</li>
            <li>hello@roastcraft.coffee</li>
          </ul>
        </div>
      </div>

      
    </footer>
  );
};

export default Footer;

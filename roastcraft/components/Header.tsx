import Link from "next/link";

const Header = () => {
  return (
    <header className="absolute top-0 left-0 z-50 w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7">
        <Link href="/" className="text-2xl font-bold text-white">
          Roast<span className="text-amber-500">Craft</span>
        </Link>

        <nav className="flex items-center gap-8 text-sm text-white">
          <Link href="/beans" className="transition hover:text-amber-500">
            Beans
          </Link>

          <Link href="/roasting" className="transition hover:text-amber-500">
            Roasting
          </Link>

          <Link href="/cafes" className="transition hover:text-amber-500">
            Cafes
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;

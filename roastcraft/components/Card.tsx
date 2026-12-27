type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Card({ children, className = "" }: CardProps) {
  return (
    <article
      className={`rounded-xl border border-white/5 bg-[#1c1b19] p-6 ${className}`}
    >
      {children}
    </article>
  );
}

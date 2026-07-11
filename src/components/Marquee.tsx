export default function Marquee({ items, className = '' }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="marquee-track">
        {row.map((it, i) => (
          <span key={i} className="inline-flex items-center">
            <span className="font-display text-4xl md:text-6xl uppercase px-6 text-outline">{it}</span>
            <span className="text-lime text-3xl md:text-5xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// Bandeau défilant pleine largeur (la 2e copie sert à boucler sans à-coup)
export default function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap px-6 text-2xl font-medium tracking-tight md:text-3xl">
          {item}
          <span className="ml-12 text-star" aria-hidden>
            ✦
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="overflow-hidden bg-accent-bg py-6 text-accent-fg">
      <div className="animate-marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

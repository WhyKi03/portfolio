// Bande défilante (la 2e copie sert à boucler sans à-coup)
export default function Marquee({
  items,
  reverse = false,
  separatorClass = "text-star",
}: {
  items: string[];
  reverse?: boolean;
  separatorClass?: string;
}) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap px-6 text-2xl font-semibold tracking-tight md:text-3xl">
          {item}
          <span className={`ml-12 ${separatorClass}`} aria-hidden>
            ✦
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`${reverse ? "animate-marquee-reverse" : "animate-marquee"} flex w-max py-5`}>
      {row(false)}
      {row(true)}
    </div>
  );
}

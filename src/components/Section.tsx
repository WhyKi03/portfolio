// Section pleine largeur : titre numéroté collant à gauche, contenu sur 9 colonnes à droite
export default function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-line">
      <div className="grid grid-cols-12 gap-x-6 gap-y-10 px-6 py-20 md:px-10 lg:py-28 xl:px-16">
        <div className="col-span-12 lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">{index}</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight lg:text-5xl">{title}</h2>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}

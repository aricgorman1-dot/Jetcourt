/** Opening of an inner page: headline on one side, a live 3D shot on the other. */
export default function PageHero({ shot, children }: { shot: string; children: React.ReactNode }) {
  return (
    <header className="page-hero" data-shot={shot}>
      <div className="wrap split">
        <div className="page-hero-copy">{children}</div>
        <div className="window" data-focus />
      </div>
    </header>
  );
}

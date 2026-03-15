import React from "react";

export const About: React.FC = () => {
  return (
    <section id="a-propos" className="section-anchor reveal">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.78fr)]">
          <div className="rounded-[2rem] border border-[color:var(--border-soft)] bg-white/72 p-8 shadow-[0_18px_45px_rgba(28,24,20,0.06)] backdrop-blur sm:p-10">
            <p className="text-sm uppercase tracking-[0.28em] text-[color:var(--color-accent-dark)]">
              À propos
            </p>
            <h2 className="mt-5 max-w-2xl font-[family:var(--font-heading)] text-4xl leading-tight text-[color:var(--color-ink)] sm:text-5xl">
              Une table gastronomique du soir, entre élégance espagnole et
              douceur méditerranéenne.
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[color:var(--color-muted)]">
              Nahlo&apos;s Restaurant célèbre une cuisine espagnole
              méditerranéenne raffinée, où la fraîcheur des poissons, le
              goût des tapas à partager et la profondeur des paellas sont
              servis dans un cadre épuré, chaleureux et intimiste.
            </p>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[color:var(--color-muted)]">
              Ici, le dîner se vit comme un moment choisi : lumière douce,
              tables soigneusement dressées, céramiques en niche et service
              du soir pour laisser toute la place à la saveur, au calme et à
              la conversation.
            </p>
          </div>

          <aside className="rounded-[2rem] border border-[color:var(--border-soft)] bg-[linear-gradient(180deg,rgba(255,250,243,0.94),rgba(238,226,205,0.92))] p-8 shadow-[0_18px_45px_rgba(28,24,20,0.08)] sm:p-10">
            <p className="text-sm uppercase tracking-[0.28em] text-[color:var(--color-muted)]">
              L&apos;identité de Nahlo&apos;s
            </p>
            <div className="mt-8 space-y-5">
              {[
                "Tapas délicates à partager en ouverture de table",
                "Poissons frais cuits avec précision et retenue",
                "Paellas généreuses au caractère méditerranéen affirmé",
                "Ambiance idéale pour un dîner raffiné ou une soirée spéciale",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-4 rounded-[1.35rem] border border-white/60 bg-white/70 p-4 reveal reveal-delay-1"
                >
                  <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[color:var(--color-accent)]" />
                  <p className="text-base leading-7 text-[color:var(--color-ink)]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

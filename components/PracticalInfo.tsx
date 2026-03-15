import React from "react";

const practicalInfo = [
  {
    label: "Réservation",
    value: "0661217517",
    href: "tel:0661217517",
  },
  {
    label: "Service",
    value: "Ouvert uniquement le soir",
  },
  {
    label: "Fermeture",
    value: "Dimanche",
  },
  {
    label: "Instagram",
    value: "@nahlosrestaurant",
    href: "https://www.instagram.com/nahlosrestaurant/",
  },
  {
    label: "Avis & localisation",
    value: "Google Maps",
    href: "https://maps.app.goo.gl/zdNCAJXT9MfuYYWM7",
  },
];

export const PracticalInfo: React.FC = () => {
  return (
    <section id="infos" className="section-anchor reveal">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,1.1fr)]">
          <div className="rounded-[2.2rem] border border-[color:var(--border-soft)] bg-[linear-gradient(180deg,rgba(255,250,243,0.98),rgba(244,236,223,0.94))] p-8 shadow-[0_20px_55px_rgba(28,24,20,0.08)] sm:p-10">
            <p className="text-sm uppercase tracking-[0.28em] text-[color:var(--color-accent-dark)]">
              Infos pratiques
            </p>
            <h2 className="mt-5 font-[family:var(--font-heading)] text-4xl leading-tight text-[color:var(--color-ink)] sm:text-5xl">
              Réserver votre soirée chez Nahlo&apos;s.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[color:var(--color-muted)]">
              Pour réserver, il suffit d&apos;appeler. Nahlo&apos;s accueille
              ses convives exclusivement le soir, dans une atmosphère pensée
              pour prendre le temps de dîner.
            </p>
            <div className="mt-10 flex flex-col gap-4">
              <a
                href="tel:0661217517"
                className="inline-flex items-center justify-center rounded-full bg-[color:var(--color-ink)] px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-paper)] transition duration-300 hover:-translate-y-0.5 hover:bg-[color:var(--color-accent-dark)]"
                style={{ color: 'white' }}
              >
                Appeler pour réserver
              </a>
              <a
                href="https://maps.app.goo.gl/zdNCAJXT9MfuYYWM7"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[color:var(--border-soft)] bg-white/70 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-ink)] transition duration-300 hover:border-[color:var(--color-accent)] hover:bg-white"
              >
                Itinéraire & avis
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 reveal">
            {practicalInfo.map((item) => {
              const content = (
                <div className="rounded-[1.7rem] border border-[color:var(--border-soft)] bg-white/72 p-6 shadow-[0_16px_40px_rgba(28,24,20,0.06)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(28,24,20,0.09)]">
                  <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--color-muted)]">
                    {item.label}
                  </p>
                  <p className="mt-4 font-[family:var(--font-heading)] text-3xl leading-tight text-[color:var(--color-ink)]">
                    {item.value}
                  </p>
                </div>
              );

              if (item.href) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  >
                    {content}
                  </a>
                );
              }

              return <div key={item.label}>{content}</div>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

import React from "react";

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="section-anchor relative pt-32 sm:pt-36 reveal">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 pb-20 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:px-8 lg:pb-28">
        <div className="flex max-w-2xl flex-col justify-center">
          <div className="fade-rise inline-flex w-fit items-center rounded-full border border-[color:var(--border-soft)] bg-white/70 px-4 py-2 text-xs uppercase tracking-[0.34em] text-[color:var(--color-muted)] shadow-[0_14px_30px_rgba(28,24,20,0.06)]">
            Restaurant gastronomique
          </div>

          <h1
            className="fade-rise mt-8 font-[family:var(--font-heading)] text-5xl leading-none text-[color:var(--color-ink)] sm:text-6xl lg:text-[5.8rem]"
            style={{ animationDelay: "120ms" }}
          >
            Nahlo&apos;s
            <span className="mt-2 block text-[0.68em] text-[color:var(--color-accent-dark)]">
              Restaurant
            </span>
          </h1>

          <p
            className="fade-rise mt-6 max-w-xl text-lg leading-8 text-[color:var(--color-muted)] sm:text-xl"
            style={{ animationDelay: "220ms" }}
          >
            Une destination du soir où la cuisine espagnole
            méditerranéenne se révèle with retenue, éclat et chaleur.
          </p>

          <p
            className="fade-rise mt-5 text-sm uppercase tracking-[0.34em] text-[color:var(--color-accent-dark)]"
            style={{ animationDelay: "300ms" }}
          >
            Paella • Tapas • Poisson
          </p>

          <p
            className="fade-rise mt-8 max-w-2xl text-base leading-8 text-[color:var(--color-muted)] sm:text-lg"
            style={{ animationDelay: "380ms" }}
          >
            À la tombée du jour, Nahlo&apos;s propose des paellas
            raffinées, des tapas à partager, des poissons frais et des
            assiettes gastronomiques dans une salle lumineuse, intime et
            profondément méditerranéenne.
          </p>

          <div
            className="fade-rise mt-10 flex flex-col gap-4 sm:flex-row"
            style={{ animationDelay: "460ms" }}
          >
            <a
              href="tel:0661217517"
              className="inline-flex items-center justify-center rounded-full bg-[color:var(--color-ink)] px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-paper)] shadow-[0_20px_50px_rgba(28,24,20,0.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-[color:var(--color-accent-dark)]"
              style={{ color: 'white' }}
            >
              Réserver
            </a>
            <a
              href="https://www.instagram.com/nahlosrestaurant/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[color:var(--border-soft)] bg-white/70 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-ink)] transition duration-300 hover:border-[color:var(--color-accent)] hover:bg-white"
            >
              Voir l&apos;Instagram
            </a>
          </div>

          <div
            className="fade-rise mt-12 grid gap-4 sm:grid-cols-3"
            style={{ animationDelay: "540ms" }}
          >
            {[
              "Service du soir uniquement",
              "Fermé dimanche",
              "Ambiance intime & raffinée",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[1.75rem] border border-[color:var(--border-soft)] bg-white/72 p-5 shadow-[0_16px_34px_rgba(28,24,20,0.06)] backdrop-blur"
              >
                <p className="text-sm uppercase tracking-[0.18em] text-[color:var(--color-muted)]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="fade-rise relative lg:pt-10"
          style={{ animationDelay: "260ms" }}
        >
          <div className="ambient-card">
            <div className="lamp lamp-left" />
            <div className="lamp lamp-center" />
            <div className="lamp lamp-right" />

            <div className="absolute left-6 top-6 rounded-full border border-white/60 bg-white/70 px-4 py-2 text-xs uppercase tracking-[0.3em] text-[color:var(--color-muted)] shadow-[0_8px_24px_rgba(28,24,20,0.08)]">
              Cuisine espagnole méditerranéenne
            </div>

            <div className="niche-grid">
              {Array.from({ length: 12 }).map((_, index) => (
                <span key={index} className="niche" />
              ))}
            </div>

            <div className="absolute bottom-6 left-6 max-w-[16rem] rounded-[1.6rem] border border-white/65 bg-[rgba(255,248,240,0.86)] p-5 shadow-[0_18px_40px_rgba(28,24,20,0.12)] backdrop-blur">
              <p className="font-[family:var(--font-heading)] text-2xl leading-none text-[color:var(--color-ink)]">
                Lumière dorée,
                <span className="mt-1 block text-[0.86em] text-[color:var(--color-accent-dark)]">
                  tables soignées
                </span>
              </p>
              <p className="mt-3 text-sm leading-6 text-[color:var(--color-muted)]">
                Un décor blanc minéral inspiré de la Méditerranée, with une
                atmosphère feutrée faite pour les longues soirées.
              </p>
            </div>

            <div className="absolute right-6 top-24 max-w-[11rem] rounded-[1.4rem] border border-[rgba(28,24,20,0.08)] bg-[rgba(28,24,20,0.88)] p-4 text-[color:var(--color-paper)] shadow-[0_16px_36px_rgba(28,24,20,0.18)]">
              <p className="text-xs uppercase tracking-[0.22em] text-[rgba(255,248,240,0.72)]">
                Le soir
              </p>
              <p className="mt-2 font-[family:var(--font-heading)] text-3xl leading-none">
                intime
              </p>
              <p className="mt-2 text-sm leading-6 text-[rgba(255,248,240,0.76)]">
                Service pensé pour le dîner et les belles parenthèses.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

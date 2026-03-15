import React from "react";

export const Discovery: React.FC = () => {
  return (
    <section id="decouverte" className="section-anchor reveal">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.28em] text-[color:var(--color-accent-dark)]">
            Avis & découverte
          </p>
          <h2 className="mt-5 font-[family:var(--font-heading)] text-4xl leading-tight text-[color:var(--color-ink)] sm:text-5xl">
            Découvrez la table à travers les regards de ses convives et ses
            images du soir.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 reveal">
          <article className="discovery-card">
            <p className="text-sm uppercase tracking-[0.3em] text-[color:var(--color-muted)]">
              Google Maps
            </p>
            <h3 className="mt-4 font-[family:var(--font-heading)] text-4xl leading-tight text-[color:var(--color-ink)]">
              Lire les avis et situer la table.
            </h3>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[color:var(--color-muted)]">
              Parcourez les retours des clients, retrouvez l&apos;adresse et
              laissez-vous guider jusqu&apos;à Nahlo&apos;s pour votre prochaine
              soirée.
            </p>
            <div className="mt-8">
              <a
                href="https://maps.app.goo.gl/zdNCAJXT9MfuYYWM7"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full bg-[color:var(--color-ink)] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-paper)] transition duration-300 hover:-translate-y-0.5 hover:bg-[color:var(--color-accent-dark)]"
                style={{ color: 'white' }}
              >
                Voir les avis & la carte
              </a>
            </div>
          </article>

          <article className="discovery-card discovery-card--dark">
            <p className="text-sm uppercase tracking-[0.3em] text-[rgba(255,248,240,0.62)]">
              Instagram
            </p>
            <h3 className="mt-4 font-[family:var(--font-heading)] text-4xl leading-tight text-[color:var(--color-paper)]">
              Suivre l&apos;univers visuel de Nahlo&apos;s.
            </h3>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[rgba(255,248,240,0.76)]">
              Ambiance de salle, assiettes raffinées, détails du décor et
              lumière de soirée : l&apos;Instagram prolonge l&apos;expérience en
              images.
            </p>
            <div className="mt-8">
              <a
                href="https://www.instagram.com/nahlosrestaurant/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full border border-white/15 bg-white/6 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-paper)] transition duration-300 hover:-translate-y-0.5 hover:bg-white/10"
                style={{ color: 'white' }}
              >
                Voir l&apos;Instagram
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

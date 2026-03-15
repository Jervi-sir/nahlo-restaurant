import React from "react";

const signatureDishes = [
  {
    title: "Paellas raffinées",
    description:
      "Des riz safranés au grain précis, travaillés avec profondeur et justesse pour une table généreuse, élégante et intensément méditerranéenne.",
    note: "Signature chaleureuse à partager",
  },
  {
    title: "Tapas gourmandes",
    description:
      "Des bouchées soignées, pensées pour ouvrir le repas avec finesse et conversation, entre textures délicates et accents ibériques.",
    note: "Idéales pour débuter la soirée",
  },
  {
    title: "Poissons frais",
    description:
      "Une sélection tournée vers l'iode, les cuissons nettes et les assaisonnements subtils, afin de laisser parler la fraîcheur du produit.",
    note: "Fraîcheur, précision, éclat",
  },
  {
    title: "Assiettes gastronomiques",
    description:
      "Des dressages équilibrés, une générosité maîtrisée et un sens du détail qui prolongent l'esprit d'une cuisine de destination.",
    note: "Ligne pure et saveurs nuancées",
  },
];

export const Cuisine: React.FC = () => {
  return (
    <section id="cuisine" className="section-anchor reveal">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.28em] text-[color:var(--color-accent-dark)]">
            Cuisine signature
          </p>
          <h2 className="mt-5 font-[family:var(--font-heading)] text-4xl leading-tight text-[color:var(--color-ink)] sm:text-5xl">
            Une carte pensée pour séduire les amateurs de belles saveurs du
            littoral espagnol.
          </h2>
          <p className="mt-6 text-lg leading-8 text-[color:var(--color-muted)]">
            Chaque assiette cherche l&apos;équilibre entre générosité,
            précision et élégance, dans un registre franc, iodé et
            profondément appétissant.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {signatureDishes.map((dish, index) => (
            <article
              key={dish.title}
              className="signature-card fade-rise reveal"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <p className="text-xs uppercase tracking-[0.32em] text-[color:var(--color-muted)]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-6 font-[family:var(--font-heading)] text-3xl leading-tight text-[color:var(--color-ink)]">
                {dish.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-[color:var(--color-muted)]">
                {dish.description}
              </p>
              <p className="mt-8 text-sm uppercase tracking-[0.2em] text-[color:var(--color-accent-dark)]">
                {dish.note}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

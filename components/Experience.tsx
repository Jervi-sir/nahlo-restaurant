import React from "react";

const atmosphereNotes = [
  {
    title: "Une adresse du soir",
    description:
      "Nahlo's reçoit uniquement le soir, dans un rythme calme et choisi, pour laisser au dîner tout son temps.",
  },
  {
    title: "Un décor méditerranéen épuré",
    description:
      "Blanc minéral, niches artisanales, suspensions tressées et lumière dorée composent une salle sobre, douce et immédiatement mémorable.",
  },
  {
    title: "Pour les belles occasions comme les dîners spontanés",
    description:
      "Table à deux, retrouvailles entre proches ou soirée à célébrer : l'atmosphère reste intime, raffinée et chaleureuse.",
  },
];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="section-anchor reveal">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(320px,1.05fr)]">
          <div className="rounded-[2.2rem] bg-[linear-gradient(180deg,rgba(31,27,24,0.98),rgba(50,42,35,0.96))] p-8 text-[color:var(--color-paper)] shadow-[0_24px_60px_rgba(28,24,20,0.18)] sm:p-10">
            <p className="text-sm uppercase tracking-[0.28em] text-[rgba(255,248,240,0.62)]">
              L&apos;expérience
            </p>
            <h2 className="mt-5 font-[family:var(--font-heading)] text-4xl leading-tight sm:text-5xl">
              Blanc minéral, lueurs ambrées, rythme feutré.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[rgba(255,248,240,0.8)]">
              Chez Nahlo&apos;s, l&apos;esprit de la Méditerranée se traduit
              par une élégance sans ostentation. Le décor respire, la lumière
              caresse la salle et chaque table semble naturellement prête à
              accueillir un dîner qui compte.
            </p>
            <div className="mt-10 rounded-[1.6rem] border border-white/10 bg-white/6 p-6">
              <p className="font-[family:var(--font-heading)] text-3xl leading-tight">
                Une atmosphère idéale pour les soirées à deux, les dîners
                choisis et les moments à célébrer.
              </p>
            </div>
          </div>

          <div className="grid gap-5">
            {atmosphereNotes.map((note, index) => (
              <article
                key={note.title}
                className="rounded-[1.9rem] border border-[color:var(--border-soft)] bg-white/72 p-7 shadow-[0_18px_45px_rgba(28,24,20,0.06)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_52px_rgba(28,24,20,0.1)] sm:p-8 reveal"
              >
                <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--color-accent-dark)]">
                  0{index + 1}
                </p>
                <h3 className="mt-4 font-[family:var(--font-heading)] text-3xl leading-tight text-[color:var(--color-ink)]">
                  {note.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-[color:var(--color-muted)]">
                  {note.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

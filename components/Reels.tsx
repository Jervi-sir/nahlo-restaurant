"use client";

import React, { useRef, useEffect } from "react";
import { InstagramEmbed } from "react-social-media-embed";

const reelHighlights = [
  {
    title: "Ambiance du soir",
    subtitle: "Lumière dorée and salle feutrée",
    description:
      "Un aperçu des suspensions tressées, des tables dressées et de l'atmosphère intime qui signe les soirées chez Nahlo's.",
  },
  {
    title: "À l'espagnole",
    subtitle: "Cuisine vivante et gestes précis",
    description:
      "Des assiettes raffinées, des tapas gourmandes et des détails de service qui traduisent l'esprit de la maison en mouvement.",
  },
  {
    title: "Instants Nahlo's",
    subtitle: "Poisson, paella, élégance",
    description:
      "Des séquences courtes pour ressentir la fraîcheur des produits, le raffinement des plats et la chaleur méditerranéenne du lieu.",
  },
];

interface ReelsProps {
  latestReels: string[];
}

export const Reels: React.FC<ReelsProps> = ({ latestReels }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || latestReels.length === 0) return;

    let animationId: number;
    let scrollPos = 0;
    const scrollSpeed = 0.5; // Higher number = faster scroll

    const animate = () => {
      scrollPos += scrollSpeed;
      if (scrollContainer) {
        // Reset scroll position if we've reached the end
        if (scrollPos >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
          scrollPos = 0;
        }
        scrollContainer.scrollLeft = scrollPos;
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    // Pause on hover
    const handleMouseEnter = () => cancelAnimationFrame(animationId);
    const handleMouseLeave = () => {
      animationId = requestAnimationFrame(animate);
    };

    scrollContainer.addEventListener("mouseenter", handleMouseEnter);
    scrollContainer.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      scrollContainer.removeEventListener("mouseenter", handleMouseEnter);
      scrollContainer.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [latestReels]);

  return (
    <section id="reels" className="section-anchor reveal">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        {/* Header Section */}
        <div className="mb-14 rounded-[2.2rem] bg-[linear-gradient(180deg,rgba(255,250,243,0.96),rgba(240,229,210,0.94))] p-8 shadow-[0_22px_55px_rgba(28,24,20,0.08)] sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-12 reveal">
          <div className="lg:max-w-3xl">
            <p className="text-sm uppercase tracking-[0.28em] text-[color:var(--color-accent-dark)]">
              Derniers reels
            </p>
            <h2 className="mt-5 font-[family:var(--font-heading)] text-4xl leading-tight text-[color:var(--color-ink)] sm:text-5xl lg:text-6xl">
              Les dernières images en mouvement de Nahlo&apos;s.
            </h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <p className="text-lg leading-8 text-[color:var(--color-muted)]">
                Cette sélection met en avant les reels les plus récents pour
                prolonger l&apos;ambiance du lieu, la finesse du service et le
                caractère des assiettes.
              </p>
              <p className="text-lg leading-8 text-[color:var(--color-muted)]">
                Une manière directe de sentir la lumière du soir, l&apos;esprit
                méditerranéen et l&apos;élégance discrète de la maison.
              </p>
            </div>
          </div>
          <div className="mt-10 lg:mt-0">
            <a
              href="https://www.instagram.com/nahlosrestaurant/reels/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full bg-[color:var(--color-ivory)] px-8 py-4.5 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-ivory)] shadow-[0_20px_50px_rgba(28,24,20,0.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-[color:var(--color-accent-dark)]"
            >
              Explorer les reels
            </a>
          </div>
        </div>

        {/* Automatic Horizontal Scroll Section */}
        <div
          ref={scrollRef}
          className="no-scrollbar -mx-4 flex gap-8 overflow-x-auto px-4 pb-12 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 select-none cursor-grab active:cursor-grabbing"
        >
          {latestReels.length > 0
            ? [...latestReels, ...latestReels].map((url, index) => (
              <div key={`${url}-${index}`} className="w-[360px] shrink-0 reel-embed-shell transition-transform duration-500 hover:scale-[1.02]">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-[0.68rem] uppercase tracking-[0.34em] text-[color:var(--color-muted)]">
                    Reel 0{(index % latestReels.length) + 1}
                  </p>
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs uppercase tracking-[0.24em] text-[color:var(--color-accent-dark)] transition hover:text-[color:var(--color-ink)]"
                  >
                    Ouvrir
                  </a>
                </div>

                <div className="flex justify-center overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-black/5">
                  <InstagramEmbed url={url} width={340} />
                </div>
              </div>
            ))
            : reelHighlights.map((reel, index) => (
              <a
                key={reel.title}
                href="https://www.instagram.com/nahlosrestaurant/reels/"
                target="_blank"
                rel="noreferrer"
                className="reel-card group w-[320px] shrink-0"
              >
                <div className="reel-card__glow" />
                <div className="reel-card__play">
                  <span className="reel-card__triangle" />
                </div>
                <div className="reel-card__content">
                  <p className="text-[0.68rem] uppercase tracking-[0.34em] text-[rgba(255,248,240,0.68)]">
                    Reel 0{index + 1}
                  </p>
                  <h3 className="mt-4 font-[family:var(--font-heading)] text-3xl leading-tight text-[color:var(--color-paper)]">
                    {reel.title}
                  </h3>
                  <p className="mt-3 text-sm uppercase tracking-[0.18em] text-[rgba(255,220,168,0.78)]">
                    {reel.subtitle}
                  </p>
                  <p className="mt-5 text-base leading-7 text-[rgba(255,248,240,0.8)]">
                    {reel.description}
                  </p>
                </div>
              </a>
            ))}
        </div>
      </div>
    </section>
  );
};

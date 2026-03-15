import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[color:var(--border-soft)] bg-[rgba(255,250,243,0.82)] reveal">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        <div>
          <p className="font-[family:var(--font-heading)] text-3xl text-[color:var(--color-ink)]">
            Nahlo&apos;s Restaurant
          </p>
          <p className="mt-2 text-sm uppercase tracking-[0.3em] text-[color:var(--color-muted)]">
            Cuisine espagnole méditerranéenne
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm leading-7 text-[color:var(--color-muted)] sm:text-right">
          <a href="tel:0661217517" className="transition hover:text-[color:var(--color-ink)]">
            Réservation : 0661217517
          </a>
          <a
            href="https://www.instagram.com/nahlosrestaurant/"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-[color:var(--color-ink)]"
          >
            Instagram
          </a>
          <a
            href="https://maps.app.goo.gl/zdNCAJXT9MfuYYWM7"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-[color:var(--color-ink)]"
          >
            Google Maps
          </a>
        </div>
      </div>
    </footer>
  );
};

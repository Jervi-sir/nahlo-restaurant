"use client";

import React from "react";

interface NavigationItem {
  href: string;
  label: string;
}

const navigation: NavigationItem[] = [
  { href: "#a-propos", label: "À propos" },
  { href: "#cuisine", label: "Cuisine" },
  { href: "#experience", label: "L'expérience" },
  { href: "#reels", label: "Reels" },
  { href: "#decouverte", label: "Découverte" },
  { href: "#infos", label: "Infos" },
];

interface HeaderProps {
  isScrolled: boolean;
}

export const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`nav-surface fixed inset-x-0 top-0 z-50 ${isScrolled ? "is-solid" : ""
        }`}
    >
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <a href="#hero" className="group inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--border-soft)] bg-white/70 text-[1.2rem] font-semibold tracking-[0.2em] text-[color:var(--color-ink)] shadow-[0_10px_30px_rgba(28,24,20,0.08)] transition-transform duration-300 group-hover:-translate-y-0.5">
              N
            </span>
            <span className="flex flex-col">
              <span className="font-[family:var(--font-heading)] text-[1.2rem] leading-none tracking-[0.08em] text-[color:var(--color-ink)]">
                Nahlo&apos;s Restaurant
              </span>
              <span className="text-[0.68rem] uppercase tracking-[0.35em] text-[color:var(--color-muted)]">
                Paella • Tapas • Poisson
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="https://www.instagram.com/nahlosrestaurant/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-[color:var(--border-soft)] px-4 py-2 text-sm font-medium text-[color:var(--color-ink)] transition duration-300 hover:border-[color:var(--color-accent)] hover:bg-white"
            >
              Instagram
            </a>
            <a
              href="tel:0661217517"
              className="inline-flex items-center rounded-full bg-[color:var(--color-ink)] px-5 py-2.5 text-sm font-semibold text-[color:var(--color-paper)] shadow-[0_18px_40px_rgba(28,24,20,0.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-[color:var(--color-accent-dark)]"
              style={{ color: 'white' }}
            >
              Réserver
            </a>
          </div>
        </div>

        <nav className="mt-4 overflow-x-auto">
          <ul className="flex min-w-max gap-2 pb-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex rounded-full border border-[color:var(--border-soft)] bg-white/45 px-4 py-2 text-sm text-[color:var(--color-ink)] transition duration-300 hover:border-[color:var(--color-accent)] hover:bg-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

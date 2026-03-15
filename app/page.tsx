"use client";

import { startTransition, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { Background } from "@/components/Background";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Cuisine } from "@/components/Cuisine";
import { Experience } from "@/components/Experience";
import { Reels } from "@/components/Reels";
import { Discovery } from "@/components/Discovery";
import { PracticalInfo } from "@/components/PracticalInfo";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const latestReelsData = [
  "https://www.instagram.com/nahlosrestaurant/p/DNqXn_8s50n/",
  "https://www.instagram.com/nahlosrestaurant/p/DQxG0RRDNWk/",
  "https://www.instagram.com/nahlosrestaurant/p/DQxLnZNjDO_/",
  "https://www.instagram.com/nahlosrestaurant/p/DQxIMvCDLLF/",
  "https://www.instagram.com/nahlosrestaurant/p/DQ46TXwDBRX/",
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScrollRef = useRef<() => void>(undefined);
  handleScrollRef.current = () => {
    const nextValue = window.scrollY > 28;

    startTransition(() => {
      setIsScrolled((currentValue) =>
        currentValue === nextValue ? currentValue : nextValue,
      );
    });
  };

  useEffect(() => {
    const listener = () => handleScrollRef.current?.();

    listener();
    window.addEventListener("scroll", listener, { passive: true });

    return () => window.removeEventListener("scroll", listener);
  }, []);

  useEffect(() => {
    const instagramWindow = window as Window & {
      instgrm?: { Embeds?: { process: () => void } };
    };

    instagramWindow.instgrm?.Embeds?.process();
  }, []);

  return (
    <div className="relative overflow-x-clip">
      <Script
        src="https://www.instagram.com/embed.js"
        strategy="lazyOnload"
        onLoad={() => {
          const instagramWindow = window as Window & {
            instgrm?: { Embeds?: { process: () => void } };
          };

          instagramWindow.instgrm?.Embeds?.process();
        }}
      />

      <ScrollReveal />
      <Background />
      <Header isScrolled={isScrolled} />

      <main>
        <Hero />
        <About />
        <Cuisine />
        <Experience />
        <Reels latestReels={latestReelsData} />
        <Discovery />
        <PracticalInfo />
      </main>

      <Footer />
    </div>
  );
}

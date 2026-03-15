"use client";

import React, { useEffect } from "react";

export const ScrollReveal: React.FC = () => {
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.15,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          // Once the animation has played, we can stop observing this element
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    // Initial check and setup
    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    // Handle dynamically added elements if necessary (e.g., after navigation or state changes)
    // For this simple landing page, a one-time selection should be enough, 
    // but the observer is active for the elements it's already watching.

    return () => observer.disconnect();
  }, []);

  return null;
};

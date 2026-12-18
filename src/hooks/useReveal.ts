// useReveal.ts: page-load and scroll animations.
// 1) Hero lines fade up in order; lines after the streaming headline wait for it to finish.
// 2) Every other section fades up the first time it scrolls into view.
import { useEffect } from "react";

export default function useReveal() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("section"));
    if (sections.length === 0) return;

    // Hero = first section. Walk down single-child wrappers (like .container) to reach its lines.
    let wrap: Element = sections[0];
    while (wrap.children.length === 1) wrap = wrap.children[0];

    let wait = 0; // extra delay for lines after the headline
    Array.from(wrap.children).forEach((el, i) => {
      const line = el as HTMLElement;
      const h1 = line.matches("h1") ? line : line.querySelector("h1");
      line.classList.add("intro");
      line.style.animationDelay = `${wait + i * 90}ms`;
      if (h1) wait = Number((h1 as HTMLElement).dataset.streamMs || 0);
    });

    // The rest: fade up when 12% of the section is on screen, then stop watching it.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    sections.slice(1).forEach((s) => {
      s.classList.add("reveal");
      observer.observe(s);
    });

    return () => observer.disconnect();
  }, []);
}

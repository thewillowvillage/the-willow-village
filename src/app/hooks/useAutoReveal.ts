import { useEffect } from "react";

/**
 * Reveal-on-scroll for the whole site.
 *
 * Targets every <section> inside <main> and the direct children of every
 * Tailwind `grid` (cards), adds the `.rv` class and observes them with an
 * IntersectionObserver. When an element enters the viewport it gets
 * `.rv-in` and fades/slides up; grid children get a slight stagger via
 * the `--rv-delay` custom property.
 *
 * Safety:
 * - If the user prefers reduced motion, or IntersectionObserver is not
 *   available, nothing is hidden — the `.rv` class is simply never added.
 * - Elements that already carry an inline transform/opacity are managed
 *   by the `motion` library; they are skipped so the two systems never
 *   fight over the same properties.
 */
export function useAutoReveal(pathname: string) {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("rv-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    const setup = () => {
      const targets = document.querySelectorAll<HTMLElement>(
        "main section, main .grid > *"
      );
      targets.forEach((el) => {
        if (el.classList.contains("rv")) return;
        // Skip elements the motion library is already animating.
        const inline = el.getAttribute("style") || "";
        if (inline.includes("transform") || inline.includes("opacity")) return;
        const parent = el.parentElement;
        if (parent && parent.classList.contains("grid")) {
          const index = Array.prototype.indexOf.call(parent.children, el);
          el.style.setProperty("--rv-delay", `${(index % 4) * 90}ms`);
        }
        el.classList.add("rv");
        observer.observe(el);
      });
    };

    const t1 = window.setTimeout(setup, 60);
    const t2 = window.setTimeout(setup, 500);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      observer.disconnect();
    };
  }, [pathname]);
}

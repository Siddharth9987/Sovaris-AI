"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { useModals } from "./ModalContext";

/**
 * Global smooth-scrolling (Lenis inertia) + scroll-triggered reveal observer mounted in RootLayout.
 * Automatically activates `[data-reveal]` elements AND section grids across all 25 routes.
 */
export function ScrollAnimator() {
  const pathname = usePathname();
  const { activeModal } = useModals();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.068,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (activeModal.kind !== "none") {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [activeModal.kind]);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Auto-tag subpage section blocks so the entire site animates on scroll
    const sections = Array.from(document.querySelectorAll("main > section"));
    sections.forEach((sec, secIdx) => {
      if (secIdx === 0) return; // keep hero / top fold immediately visible
      const targets = sec.querySelectorAll(
        ":scope > .arm-grid > *, :scope .arm-case-row, :scope article"
      );
      targets.forEach((el, idx) => {
        if (!el.hasAttribute("data-reveal")) {
          el.setAttribute("data-reveal", "up");
          (el as HTMLElement).style.setProperty(
            "--reveal-delay",
            `${Math.min(idx * 55, 220)}ms`
          );
        }
      });
    });

    const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      revealEls.forEach((el) => el.setAttribute("data-revealed", "true"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.setAttribute("data-revealed", "true");
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

/**
 * Armory signature scroll-linked character-by-character opacity reveal.
 */
export function ScrollTextReveal({
  text,
  mutedTail,
  className = "a-h3",
  style,
}: {
  text: string;
  mutedTail?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let raf = 0;
    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Starts illuminating at 88% viewport height, completes at 34% viewport height
      const raw = (vh * 0.88 - rect.top) / (vh * 0.54);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const combined = mutedTail ? `${text} ${mutedTail}` : text;
  const splitIdx = text.length;
  const total = combined.length || 1;

  return (
    <h2 ref={containerRef} className={className} style={style}>
      <span className="sr-only">{combined}</span>
      <span aria-hidden="true">
        {combined.split("").map((ch, idx) => {
          const charThreshold = idx / total;
          const active = progress >= charThreshold;
          const isTail = mutedTail ? idx > splitIdx : false;
          const opacity = active ? (isTail ? 0.68 : 1) : 0.22;
          return (
            <span key={idx} className="arm-reveal-char" style={{ opacity }}>
              {ch}
            </span>
          );
        })}
      </span>
    </h2>
  );
}

/**
 * Scroll-triggered animated number counter (e.g. 10 mo, $50k, $110k).
 */
export function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  durationMs = 1100,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(0);
  const hasStarted = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setValue(target);
      return;
    }

    const runAnimation = () => {
      if (hasStarted.current) return;
      hasStarted.current = true;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / durationMs);
        // easeOutCubic
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(Math.round(eased * target));
        if (t < 1) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          runAnimation();
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [target, durationMs]);

  return (
    <span ref={ref}>
      {prefix}
      {value.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

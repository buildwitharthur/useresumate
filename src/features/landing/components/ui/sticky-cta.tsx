"use client";

import { useEffect, useState } from "react";

import { cn } from "@/shared/lib/cn";
import { CtaLink } from "./cta-link";

/**
 * Barra de ação fixa no celular. Aparece depois que o CTA do hero sai da tela
 * e some quando o CTA final aparece, para não cobrir o rodapé.
 */
export const StickyCta = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById("hero-cta");
    const finalCta = document.getElementById("cta-final");
    if (!heroCta || !finalCta) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const pastHero = heroCta.getBoundingClientRect().bottom < 0;
      const beforeFinal =
        finalCta.getBoundingClientRect().top > window.innerHeight;
      setVisible(pastHero && beforeFinal);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      inert={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t bg-background/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 motion-reduce:transition-none md:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <CtaLink className="w-full" />
    </div>
  );
};

"use client";

import { useEffect, useState } from "react";
import { Expand, MousePointer2, X } from "lucide-react";

export type ShowcasePieceData = { src: string; alt: string; label?: string };

const isNewsletter = (piece: ShowcasePieceData) =>
  /newsletter/i.test(piece.label ?? "") || /newsletter/i.test(piece.src);

/**
 * Pieza del portafolio. Newsletters: visor con scroll interno para leer la
 * pieza completa sin recorte + expandir a pantalla completa con scroll.
 * Resto: clic abre lightbox con la imagen completa, sin salir del sitio.
 */
export default function ShowcasePiece({
  piece,
  large = false,
}: {
  piece: ShowcasePieceData;
  large?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const newsletter = isNewsletter(piece);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {newsletter ? (
        <figure className="mx-auto w-full max-w-[440px] overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0b] sm:rounded-[28px]">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-bone">Newsletter</span>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={`Expandir newsletter: ${piece.alt}`}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/15 px-3 text-[10px] uppercase tracking-[0.16em] text-paper transition-colors hover:border-gold hover:text-gold"
            >
              <Expand size={12} /> Expandir
            </button>
          </div>
          {/* Scroll interno: la pieza completa se lee deslizando, sin recorte. */}
          <div
            className="max-h-[min(720px,72vh)] w-full overflow-y-auto overscroll-contain [scrollbar-width:thin]"
            tabIndex={0}
            aria-label={`Newsletter completo, desliza para leer: ${piece.alt}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={piece.src} alt={piece.alt} loading="lazy" className="h-auto w-full" />
          </div>
          <figcaption className="flex items-center justify-center gap-2 border-t border-white/10 px-4 py-3 text-[10px] uppercase tracking-[0.2em] text-bone">
            <MousePointer2 size={12} className="text-gold" />
            Desliza dentro del visor para verlo completo
          </figcaption>
        </figure>
      ) : (
        <figure className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111] sm:rounded-[28px]">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Ver pieza completa: ${piece.alt}`}
            className="block w-full cursor-zoom-in"
          >
            {large ? (
              /* Hero: pieza completa a su proporción natural, sin recorte. */
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={piece.src}
                alt={piece.alt}
                loading="lazy"
                className="mx-auto h-auto max-h-[85vh] w-full object-contain"
              />
            ) : (
              <span className="relative block aspect-[4/5] w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={piece.src}
                  alt={piece.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.04]"
                />
              </span>
            )}
          </button>
          {piece.label ? (
            <figcaption className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur">
              {piece.label}
            </figcaption>
          ) : null}
        </figure>
      )}

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={piece.alt}
          className="fixed inset-0 z-[90] flex flex-col bg-black/95 backdrop-blur"
          onClick={() => setOpen(false)}
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <p className="max-w-[80%] truncate text-xs uppercase tracking-[0.18em] text-bone">
              {piece.label ? `${piece.label} · ` : ""}
              {piece.alt}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-paper transition-colors hover:border-gold hover:text-gold"
            >
              <X size={18} />
            </button>
          </div>
          {/* Lightbox con scroll propio: newsletters largos se leen completos. */}
          <div
            className="flex-1 overflow-y-auto overscroll-contain px-4 pb-8 sm:px-6"
            onClick={(event) => event.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={piece.src}
              alt={piece.alt}
              className={
                newsletter
                  ? "mx-auto h-auto w-full max-w-[640px] rounded-xl"
                  : "mx-auto max-h-[calc(100vh-120px)] w-auto max-w-full rounded-xl object-contain"
              }
            />
          </div>
        </div>
      ) : null}
    </>
  );
}

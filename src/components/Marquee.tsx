import { Sparkle } from "lucide-react";
import { marqueeItems } from "../data";

export function Marquee() {
  return (
    <div className="relative overflow-clip border-y border-line bg-ink-2/70 py-5">
      <div className="flex w-max animate-marquee items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
            {marqueeItems.map((label) => (
              <span key={`${copy}-${label}`} className="flex items-center">
                <span className="px-8 font-display text-xl font-semibold uppercase tracking-wide text-mist/70 md:text-2xl">
                  {label}
                </span>
                <Sparkle className="h-4 w-4 shrink-0 text-turq" fill="currentColor" />
              </span>
            ))}
          </div>
        ))}
      </div>
      {/* Fundidos laterales */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}

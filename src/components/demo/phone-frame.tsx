"use client";

/**
 * Device chrome for the in-page app demo.
 *
 * The outer frame adapts to the page theme via the `.device-frame` token class
 * (see globals.css); the screen itself is ALWAYS light — like the real app's
 * light theme — using explicit light colors so it looks identical under the
 * landing page's light and dark modes. The screen root sets `dir` from i18n so
 * the whole mini-app mirrors for Arabic, including the status bar.
 */

import type { ReactNode } from "react";
import { BatteryFull, Signal, Wifi } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function PhoneFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { dir, fmtNum } = useI18n();

  return (
    <div
      className={cn(
        "device-frame relative aspect-[9/19] w-[340px] shrink-0 rounded-[2.6rem] p-[10px] select-none sm:w-[370px]",
        className,
      )}
    >
      <div
        dir={dir}
        className="relative flex h-full w-full flex-col overflow-hidden rounded-[2.1rem] bg-[#F7F9F8] ring-1 ring-stone-900/5"
      >
        {/* status bar + dynamic island (grid mirrors automatically in RTL) */}
        <header className="relative z-10 shrink-0">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center px-5 pb-1 pt-2.5">
            <span className="tnum justify-self-start text-[11px] font-bold text-stone-900">
              {fmtNum("9:41")}
            </span>
            <div
              className="h-[22px] w-[86px] rounded-full bg-stone-950"
              aria-hidden="true"
            />
            <div className="flex items-center justify-self-end gap-1.5 text-stone-900">
              <Signal className="size-3" strokeWidth={2.6} aria-hidden="true" />
              <Wifi className="size-3" strokeWidth={2.6} aria-hidden="true" />
              <BatteryFull
                className="size-3.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </div>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}

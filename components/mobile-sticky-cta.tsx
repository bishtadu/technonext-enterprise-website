"use client";

import Link from "next/link";
import { CalendarCheck, Compass } from "lucide-react";

export function MobileStickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-deep-blue/10 bg-white/95 p-3 shadow-[0_-12px_30px_rgba(7,43,95,0.12)] backdrop-blur lg:hidden">
      <div className="grid grid-cols-2 gap-3">
        <Link
          href="/logistics-solutions"
          className="inline-flex h-12 items-center justify-center gap-2 rounded border border-deep-blue/15 bg-white text-sm font-bold text-deep-blue shadow-sm"
        >
          <Compass size={18} />
          Solutions
        </Link>
        <Link
          href="/contact"
          className="inline-flex h-12 items-center justify-center gap-2 rounded bg-orange text-sm font-bold text-white shadow-sm"
        >
          <CalendarCheck size={18} />
          Consult
        </Link>
      </div>
    </div>
  );
}

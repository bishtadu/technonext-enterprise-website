"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { megaMenu, navItems } from "@/lib/site-data";
import { ButtonLink } from "@/components/ui-primitives";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-deep-blue/10 bg-white/92 backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between gap-5">
        <Link href="/" className="flex items-center gap-3" aria-label="Technonext home">
          <span className="relative grid size-10 place-items-center rounded bg-deep-blue text-xl font-black text-white">
            T
            <span className="absolute -right-1 -top-1 size-4 rotate-45 rounded-sm bg-orange" />
          </span>
          <span className="leading-none">
            <span className="block text-2xl font-black tracking-tight text-deep-blue">
              TECHNO<span className="text-orange">NEXT</span>
            </span>
            <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.28em] text-muted">
              Technologies
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`focus-ring rounded px-3 py-2 text-sm font-semibold transition ${
                  active ? "bg-paper text-deep-blue" : "text-ink/70 hover:bg-paper hover:text-deep-blue"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="group relative">
            <button className="focus-ring inline-flex items-center gap-1 rounded px-3 py-2 text-sm font-semibold text-ink/70 transition hover:bg-paper hover:text-deep-blue">
              Capabilities
              <ChevronDown size={15} />
            </button>
            <div className="invisible absolute right-0 top-full w-[620px] translate-y-2 opacity-0 transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="enterprise-card mt-3 grid grid-cols-2 gap-4 p-4">
                {megaMenu.map((group) => (
                  <div key={group.label}>
                    <Link href={group.href} className="font-bold text-deep-blue hover:text-orange">
                      {group.label}
                    </Link>
                    <div className="mt-3 grid gap-2">
                      {group.items.map((subitem) => (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          className="rounded bg-paper px-3 py-2 text-sm text-muted transition hover:text-deep-blue"
                        >
                          {subitem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink href="/contact" variant="secondary" className="min-h-11">
            Contact
          </ButtonLink>
          <ButtonLink href="/contact" className="min-h-11">
            Book a Consultation
          </ButtonLink>
        </div>

        <button
          type="button"
          className="focus-ring grid size-11 place-items-center rounded border border-deep-blue/15 text-deep-blue lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-deep-blue/10 bg-white lg:hidden">
          <nav className="container-shell grid gap-2 py-4" aria-label="Mobile navigation">
            {[...navItems, { label: "Software Development", href: "/software-development" }, { label: "Freight Technology", href: "/freight-technology" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded bg-paper px-4 py-3 text-sm font-semibold text-deep-blue"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink href="/contact" className="mt-2" onClick={() => setOpen(false)}>
              Book a Consultation
            </ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

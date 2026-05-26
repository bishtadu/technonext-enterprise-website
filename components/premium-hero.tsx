"use client";

import { ArrowRight, Boxes, DatabaseZap, Globe2, Radar, Route, ShieldCheck, Truck } from "lucide-react";
import { FloatCard, Reveal } from "@/components/motion-primitives";
import { ButtonLink } from "@/components/ui-primitives";
import { heroStats } from "@/lib/site-data";

function DashboardVisual() {
  return (
    <div className="relative min-h-[520px] overflow-hidden rounded bg-deep-blue p-5 text-white shadow-[0_34px_100px_rgba(7,43,95,0.28)]">
      <div className="absolute inset-0 dark-grid opacity-80" />
      <div className="relative z-10 grid gap-4">
        <div className="flex items-center justify-between rounded bg-white/10 p-4 ring-1 ring-white/15">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange">Control tower</p>
            <p className="mt-1 text-2xl font-semibold">Freight Operations Live</p>
          </div>
          <span className="rounded bg-emerald-400/18 px-3 py-1 text-xs font-bold text-emerald-100">99.98% uptime</span>
        </div>

        <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded bg-white/10 p-4 ring-1 ring-white/15">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-white/75">Global route map</span>
              <Globe2 className="text-orange" size={20} />
            </div>
            <div className="relative h-52 rounded bg-[#061d40] p-4">
              <div className="absolute left-[14%] top-[34%] size-3 rounded-full bg-orange shadow-[0_0_0_8px_rgba(255,122,26,0.18)]" />
              <div className="absolute right-[18%] top-[28%] size-3 rounded-full bg-data shadow-[0_0_0_8px_rgba(22,163,168,0.18)]" />
              <div className="absolute bottom-[23%] left-[46%] size-3 rounded-full bg-white shadow-[0_0_0_8px_rgba(255,255,255,0.14)]" />
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 420 220" fill="none" aria-hidden="true">
                <path d="M62 84C136 32 199 56 238 123C270 178 329 154 352 70" stroke="#FF7A1A" strokeWidth="2" strokeDasharray="7 8" />
                <path d="M62 84C134 152 215 180 352 70" stroke="#16A3A8" strokeWidth="2" strokeDasharray="5 9" />
              </svg>
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-3 text-xs">
                {["Dhaka", "Singapore", "Dubai"].map((city) => (
                  <span key={city} className="rounded bg-white/10 px-3 py-2 text-center">{city}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            {[
              { label: "Active shipments", value: "12,480", icon: Truck },
              { label: "Exception rate", value: "1.8%", icon: Radar },
              { label: "Automation flows", value: "86", icon: Route }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="rounded bg-white/10 p-4 ring-1 ring-white/15">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/70">{item.label}</span>
                    <Icon size={18} className="text-orange" />
                  </div>
                  <p className="mt-3 text-3xl font-semibold">{item.value}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {["API health", "Carrier sync", "Customer SLA"].map((item, index) => (
            <div key={item} className="rounded bg-white/10 p-3 ring-1 ring-white/15">
              <div className="mb-2 flex items-center justify-between text-xs text-white/70">
                <span>{item}</span>
                <span>{index === 0 ? "100%" : index === 1 ? "97%" : "99%"}</span>
              </div>
              <div className="h-2 rounded bg-white/12">
                <div className="h-2 rounded bg-orange" style={{ width: `${index === 1 ? 78 : 92}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PremiumHero() {
  return (
    <section className="relative overflow-hidden bg-paper control-grid">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-deep-blue via-orange to-data" />
      <div className="container-shell grid gap-10 py-10 lg:grid-cols-[0.92fr_1fr] lg:items-center lg:py-14">
        <Reveal>
          <span className="eyebrow">
            <ShieldCheck size={16} />
            Enterprise logistics technology partner
          </span>
          <h1 className="mt-5 max-w-4xl text-balance text-4xl font-semibold leading-[1.03] text-deep-blue sm:text-5xl lg:text-6xl">
            Enterprise Logistics Technology Built to Move Faster
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            Technonext builds scalable freight, supply chain, AI, and custom software platforms for companies that need reliable digital infrastructure.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" className="sm:px-6">
              Book a Consultation
              <ArrowRight size={18} />
            </ButtonLink>
            <ButtonLink href="/logistics-solutions" variant="secondary" className="sm:px-6">
              Explore Solutions
            </ButtonLink>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {heroStats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div key={stat.label} className="flex items-center gap-3 rounded border border-deep-blue/10 bg-white/90 p-4 shadow-sm">
                  <span className="grid size-10 shrink-0 place-items-center rounded bg-deep-blue text-orange">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">{stat.label}</p>
                    <p className="mt-1 font-bold text-deep-blue">{stat.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative">
            <FloatCard className="absolute -left-3 top-8 z-20 hidden rounded bg-white p-4 shadow-2xl ring-1 ring-deep-blue/10 lg:block">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange">Platform depth</p>
              <p className="mt-1 text-lg font-bold text-deep-blue">Freight + AI + custom software</p>
            </FloatCard>
            <FloatCard className="absolute -right-3 bottom-10 z-20 hidden rounded bg-white p-4 shadow-2xl ring-1 ring-deep-blue/10 lg:block">
              <div className="flex items-center gap-3">
                <DatabaseZap className="text-data" size={22} />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Integration-ready</p>
                  <p className="font-bold text-deep-blue">ERP, CRM, carrier APIs</p>
                </div>
              </div>
            </FloatCard>
            <DashboardVisual />
            <div className="mt-4 grid grid-cols-3 gap-3 text-sm font-semibold text-deep-blue">
              {[["Freight", Truck], ["Warehouse", Boxes], ["Analytics", DatabaseZap]].map(([label, Icon]) => {
                const SafeIcon = Icon as typeof Truck;
                return (
                  <div key={label as string} className="flex items-center justify-center gap-2 rounded bg-white p-3 shadow-sm ring-1 ring-deep-blue/10">
                    <SafeIcon size={17} className="text-orange" />
                    {label as string}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

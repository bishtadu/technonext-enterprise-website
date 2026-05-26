import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { clientLogos, navItems, services, site } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="dark-grid text-white">
      <div className="container-shell grid gap-10 py-16 lg:grid-cols-[1.1fr_0.75fr_0.9fr_1fr]">
        <div>
          <Link href="/" className="mb-5 inline-flex items-center gap-3 rounded bg-white p-3" aria-label="Technonext home">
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
          <p className="max-w-md text-3xl font-semibold leading-tight">
            Enterprise logistics technology for faster, smarter operations.
          </p>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/72">
            Scalable freight, supply chain, AI, and custom software platforms for companies that need reliable digital infrastructure.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-orange">Navigate</h2>
          <div className="mt-5 grid gap-3 text-sm">
            <Link href="/" className="text-white/78 transition hover:text-white">Home</Link>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-white/78 transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-orange">Services</h2>
          <div className="mt-5 grid gap-3 text-sm">
            {services.slice(0, 6).map((service) => (
              <Link
                key={service.slug}
                href={`/services#${service.slug}`}
                className="text-white/78 transition hover:text-white"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-orange">Contact</h2>
          <div className="mt-5 grid gap-4 text-sm text-white/78">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-start gap-3 transition hover:text-white">
              <Phone className="mt-0.5 shrink-0 text-orange" size={17} />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-start gap-3 transition hover:text-white">
              <Mail className="mt-0.5 shrink-0 text-orange" size={17} />
              {site.email}
            </a>
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 shrink-0 text-orange" size={17} />
              {site.address}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {clientLogos.slice(0, 4).map((client) => (
              <span key={client} className="rounded border border-white/12 px-3 py-1 text-xs text-white/70">
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="container-shell flex flex-col gap-2 text-xs text-white/58 sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white">Terms & Conditions</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

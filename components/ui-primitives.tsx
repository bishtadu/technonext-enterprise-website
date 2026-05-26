import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark" | "ghost";
};

const variants = {
  primary: "bg-orange text-white shadow-[0_18px_36px_rgba(255,122,26,0.24)] hover:bg-[#e8660f]",
  secondary: "border border-deep-blue/15 bg-white text-deep-blue hover:border-orange hover:text-orange",
  dark: "bg-deep-blue text-white hover:bg-operational-blue",
  ghost: "text-deep-blue hover:text-orange"
};

export function ButtonLink({ href, children, variant = "primary", className = "", ...props }: ButtonLinkProps) {
  const classes = `focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded px-5 text-sm font-bold transition ${variants[variant]} ${className}`;

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left"
}: {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight text-deep-blue sm:text-5xl">
        {title}
      </h2>
      {text ? <p className="mt-4 text-base leading-8 text-muted">{text}</p> : null}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 text-sm font-bold text-deep-blue transition hover:text-orange">
      {children}
      <ArrowRight size={16} />
    </Link>
  );
}

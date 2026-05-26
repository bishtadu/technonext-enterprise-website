"use client";

import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/motion-primitives";
import { testimonials } from "@/lib/site-data";

export function TestimonialCarousel() {
  const [offset, setOffset] = useState(0);
  const visible = useMemo(() => {
    return testimonials.map((_, index) => testimonials[(index + offset) % testimonials.length]).slice(0, 3);
  }, [offset]);

  return (
    <section className="section-y bg-white">
      <div className="container-shell">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow justify-center">Enterprise trust</span>
            <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight text-deep-blue sm:text-5xl">
              Built for teams that cannot afford fragile software.
            </h2>
            <p className="mt-4 text-base leading-8 text-muted">
              Trust-building copy should be validated with client approvals before launch, then strengthened with named case studies.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-12">
          <div className="grid gap-6 lg:grid-cols-3">
            {visible.map((review, index) => (
              <Reveal key={`${review.name}-${offset}`} delay={index * 0.06}>
                <article className="enterprise-card h-full p-6">
                  <Quote className="text-orange" size={30} />
                  <p className="mt-5 text-lg leading-8 text-ink">&ldquo;{review.quote}&rdquo;</p>
                  <div className="mt-7 border-t border-deep-blue/10 pt-5">
                    <h3 className="font-bold text-deep-blue">{review.name}</h3>
                    <p className="mt-1 text-sm text-muted">{review.role}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setOffset((value) => (value - 1 + testimonials.length) % testimonials.length)}
              className="focus-ring grid size-11 place-items-center rounded bg-deep-blue text-white transition hover:bg-operational-blue"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={() => setOffset((value) => (value + 1) % testimonials.length)}
              className="focus-ring grid size-11 place-items-center rounded bg-orange text-white transition hover:bg-[#e8660f]"
              aria-label="Next testimonial"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

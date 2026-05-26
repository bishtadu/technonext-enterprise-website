"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { services } from "@/lib/site-data";

const leadSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email"),
  company: z.string().min(2, "Enter your company"),
  phone: z.string().min(6, "Enter a phone number"),
  interest: z.string().min(1),
  budget: z.string().min(1),
  timeline: z.string().min(1),
  message: z.string().min(12, "Share a little context"),
  website: z.string().optional()
});

type LeadFormValues = z.infer<typeof leadSchema>;

const inputClass =
  "h-12 w-full rounded border border-deep-blue/12 bg-white px-4 text-sm text-ink outline-none transition placeholder:text-muted/60 focus:border-orange focus:ring-2 focus:ring-orange/20";
const labelClass = "text-sm font-semibold text-deep-blue";

export function LeadForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      interest: "Logistics Platform Engineering",
      budget: "To be discussed",
      timeline: "This quarter"
    }
  });

  async function onSubmit(values: LeadFormValues) {
    if (values.website) {
      setStatus("success");
      return;
    }

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values)
    });

    if (response.ok) {
      setStatus("success");
      reset();
      return;
    }

    setStatus("error");
  }

  const fieldError = (name: keyof LeadFormValues) =>
    errors[name] ? <span className="text-xs font-semibold text-red-600">{errors[name]?.message}</span> : null;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={`grid gap-4 ${compact ? "" : "enterprise-card p-5 sm:p-6"}`}>
      <div className="hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className={labelClass}>Name</span>
          <input className={inputClass} placeholder="Your name" autoComplete="name" {...register("name")} />
          {fieldError("name")}
        </label>
        <label className="grid gap-2">
          <span className={labelClass}>Work email</span>
          <input className={inputClass} placeholder="you@company.com" autoComplete="email" {...register("email")} />
          {fieldError("email")}
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className={labelClass}>Company</span>
          <input className={inputClass} placeholder="Company name" autoComplete="organization" {...register("company")} />
          {fieldError("company")}
        </label>
        <label className="grid gap-2">
          <span className={labelClass}>Phone</span>
          <input className={inputClass} placeholder="+880..." autoComplete="tel" {...register("phone")} />
          {fieldError("phone")}
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="grid gap-2">
          <span className={labelClass}>Interest</span>
          <select className={inputClass} {...register("interest")}>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2">
          <span className={labelClass}>Budget</span>
          <select className={inputClass} {...register("budget")}>
            {["To be discussed", "$10k-$25k", "$25k-$75k", "$75k+", "Dedicated team"].map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2">
          <span className={labelClass}>Timeline</span>
          <select className={inputClass} {...register("timeline")}>
            {["This quarter", "1-3 months", "3-6 months", "6+ months", "Exploring"].map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="grid gap-2">
        <span className={labelClass}>Project context</span>
        <textarea
          className="min-h-32 w-full resize-y rounded border border-deep-blue/12 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted/60 focus:border-orange focus:ring-2 focus:ring-orange/20"
          placeholder="Tell us about the workflow, platform, integration, or logistics challenge."
          {...register("message")}
        />
        {fieldError("message")}
      </label>

      {status !== "idle" ? (
        <div className={`rounded px-4 py-3 text-sm font-semibold ${status === "success" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
          {status === "success"
            ? "Thank you. The Technonext team will review your inquiry and follow up."
            : "The form could not be sent. Please email info@technonext.com directly."}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded bg-orange px-5 text-sm font-bold text-white transition hover:bg-[#e8660f] disabled:cursor-not-allowed disabled:opacity-70"
      >
        <Send size={17} />
        {isSubmitting ? "Sending..." : "Request Consultation"}
      </button>
    </form>
  );
}

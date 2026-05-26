import { NextResponse } from "next/server";
import { z } from "zod";

const leadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().min(2),
  phone: z.string().min(6),
  interest: z.string().min(1),
  budget: z.string().min(1),
  timeline: z.string().min(1),
  message: z.string().min(12),
  website: z.string().optional()
});

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = leadSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid lead data" }, { status: 400 });
  }

  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const endpoint = process.env.LEAD_WEBHOOK_URL;

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "technonext-website",
        receivedAt: new Date().toISOString(),
        ...parsed.data
      })
    });

    if (!response.ok) {
      return NextResponse.json({ ok: false, error: "Lead webhook failed" }, { status: 502 });
    }
  }

  return NextResponse.json({ ok: true });
}

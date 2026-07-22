import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { recommendProgram } from "@/lib/groq";

type Lead = {
  name: string;
  email: string;
  phone: string;
  company: string;
  candidates: number;
  location: string;
  courseDomain: string;
  deliveryMode: string;
  submittedAt: string;
};

/**
 * Leads are kept in module memory and mirrored to .data/leads.json when the
 * filesystem is writable (local dev). On Vercel the filesystem is read-only,
 * so the file write silently no-ops. Swapping in a database here is the
 * documented next step in the README.
 */
const leads: Lead[] = [];
const LEADS_FILE = path.join(process.cwd(), ".data", "leads.json");

function validationError(body: Record<string, unknown>): string | null {
  const requiredStrings = [
    ["name", "Name is required"],
    ["email", "Email is required"],
    ["phone", "Contact number is required"],
    ["company", "Company name is required"],
    ["location", "Location is required"],
    ["courseDomain", "Course domain is required"],
    ["deliveryMode", "Mode of delivery is required"],
  ] as const;

  for (const [field, message] of requiredStrings) {
    const value = body[field];
    if (typeof value !== "string" || !value.trim()) return message;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email as string)) {
    return "Please enter a valid email";
  }
  const candidates = Number(body.candidates);
  if (!Number.isFinite(candidates) || candidates <= 0) {
    return "Number of candidates must be greater than 0";
  }
  return null;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const error = validationError(body);
  if (error) {
    return NextResponse.json({ error }, { status: 422 });
  }

  const lead: Lead = {
    name: (body.name as string).trim(),
    email: (body.email as string).trim().toLowerCase(),
    phone: (body.phone as string).trim(),
    company: (body.company as string).trim(),
    candidates: Number(body.candidates),
    location: (body.location as string).trim(),
    courseDomain: body.courseDomain as string,
    deliveryMode: body.deliveryMode as string,
    submittedAt: new Date().toISOString(),
  };

  leads.push(lead);

  try {
    await fs.mkdir(path.dirname(LEADS_FILE), { recursive: true });
    await fs.writeFile(LEADS_FILE, JSON.stringify(leads, null, 2));
  } catch {
    // read-only filesystem (vercel), lead is still held in memory
  }

  // best-effort recommendation, resolves null on any error or missing key
  const recommendation = await recommendProgram({
    name: lead.name,
    company: lead.company,
    candidates: lead.candidates,
    courseDomain: lead.courseDomain,
    deliveryMode: lead.deliveryMode,
  });

  return NextResponse.json(
    { ok: true, received: lead.submittedAt, recommendation },
    { status: 201 },
  );
}

/** Small status endpoint: how many leads this server instance has collected. */
export async function GET() {
  return NextResponse.json({ count: leads.length });
}

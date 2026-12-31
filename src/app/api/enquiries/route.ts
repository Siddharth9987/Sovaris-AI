import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { countRecentEnquiriesByEmail, insertEnquiry } from "@/lib/db";

const EnquirySchema = z.object({
  purpose: z.enum(["demo", "assessment", "quote", "pilot", "privacy"]).default("demo"),
  name: z.string().trim().min(1, "Name is required").max(90, "Name is too long"),
  email: z.string().trim().email("Enter a valid work email").max(254).transform((v) => v.toLowerCase()),
  company: z.string().trim().min(1, "Company is required").max(130, "Company name is too long"),
  workflow: z.string().trim().max(1200, "Workflow description is too long").optional().default(""),
  website: z.literal(""),
});

export async function POST(req: NextRequest) {
  const secFetchSite = req.headers.get("sec-fetch-site");
  if (secFetchSite === "cross-site") {
    return NextResponse.json({ error: "Cross-site requests are not permitted." }, { status: 403 });
  }

  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json({ error: "Content-Type must be application/json." }, { status: 415 });
  }

  let rawBody: string;
  try {
    rawBody = await req.text();
  } catch {
    return NextResponse.json({ error: "Could not read request body." }, { status: 400 });
  }

  if (Buffer.byteLength(rawBody, "utf8") > 10000) {
    return NextResponse.json({ error: "Request body exceeds 10,000 byte limit." }, { status: 413 });
  }

  let json: unknown;
  try {
    json = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = EnquirySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed.",
        issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
      },
      { status: 400 }
    );
  }

  const recentCount = await countRecentEnquiriesByEmail(parsed.data.email);
  if (recentCount >= 5) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please wait before submitting another request." },
      { status: 429 }
    );
  }

  const saved = await insertEnquiry({
    name: parsed.data.name,
    company: parsed.data.company,
    work_email: parsed.data.email,
    purpose: parsed.data.purpose,
    workflow: parsed.data.workflow,
  });

  return NextResponse.json(
    {
      ok: true,
      id: saved.id,
      message:
        "Request received. Thank you. Your request is saved for follow-up. No automatic email has been sent.",
    },
    { status: 201 }
  );
}

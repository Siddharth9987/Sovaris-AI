import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { incrementEventCount } from "@/lib/db";

const EventSchema = z.object({
  event: z.enum(["calculator", "demo", "checklist", "guide"]),
  optedIn: z.literal(true),
});

export async function POST(req: NextRequest) {
  const dnt = req.headers.get("dnt");
  const gpc = req.headers.get("sec-gpc");
  if (dnt === "1" || gpc === "1") {
    return NextResponse.json({ ok: true, ignored: true }, { status: 200 });
  }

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

  if (Buffer.byteLength(rawBody, "utf8") > 150) {
    return NextResponse.json({ error: "Payload exceeds 150 byte limit." }, { status: 413 });
  }

  let json: unknown;
  try {
    json = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = EventSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid event payload." }, { status: 400 });
  }

  const row = await incrementEventCount(parsed.data.event);
  return NextResponse.json({ ok: true, event: row.event, total: row.total }, { status: 200 });
}

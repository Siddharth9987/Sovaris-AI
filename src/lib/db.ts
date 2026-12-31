import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

export type EnquiryPurpose = "demo" | "assessment" | "quote" | "pilot" | "privacy";
export type TrackedEvent = "calculator" | "demo" | "checklist" | "guide";

export interface DemoEnquiryRow {
  id: string;
  name: string;
  company: string;
  work_email: string;
  purpose: EnquiryPurpose;
  workflow: string;
  created_at: string;
}

export interface SiteEventCountRow {
  event: TrackedEvent;
  total: number;
}

interface LocalStore {
  demo_enquiries: DemoEnquiryRow[];
  site_event_counts: Record<TrackedEvent, number>;
}

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "sovaris-db.json");

const DEFAULT_STORE: LocalStore = {
  demo_enquiries: [],
  site_event_counts: {
    calculator: 0,
    demo: 0,
    checklist: 0,
    guide: 0,
  },
};

async function readStore(): Promise<LocalStore> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<LocalStore>;
    return {
      demo_enquiries: Array.isArray(parsed.demo_enquiries) ? parsed.demo_enquiries : [],
      site_event_counts: {
        calculator: parsed.site_event_counts?.calculator ?? 0,
        demo: parsed.site_event_counts?.demo ?? 0,
        checklist: parsed.site_event_counts?.checklist ?? 0,
        guide: parsed.site_event_counts?.guide ?? 0,
      },
    };
  } catch {
    return {
      demo_enquiries: [],
      site_event_counts: { ...DEFAULT_STORE.site_event_counts },
    };
  }
}

async function writeStore(store: LocalStore): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DB_FILE, JSON.stringify(store, null, 2), "utf-8");
}

export async function countRecentEnquiriesByEmail(email: string, windowMs = 3600_000): Promise<number> {
  const store = await readStore();
  const cutoff = Date.now() - windowMs;
  return store.demo_enquiries.filter((row) => {
    if (row.work_email !== email) return false;
    const ts = Date.parse(row.created_at);
    return !Number.isNaN(ts) && ts >= cutoff;
  }).length;
}

export async function insertEnquiry(input: {
  name: string;
  company: string;
  work_email: string;
  purpose: EnquiryPurpose;
  workflow: string;
}): Promise<DemoEnquiryRow> {
  const store = await readStore();
  const row: DemoEnquiryRow = {
    id: crypto.randomUUID(),
    name: input.name,
    company: input.company,
    work_email: input.work_email,
    purpose: input.purpose,
    workflow: input.workflow,
    created_at: new Date().toISOString(),
  };
  store.demo_enquiries.push(row);
  await writeStore(store);
  return row;
}

export async function incrementEventCount(event: TrackedEvent): Promise<SiteEventCountRow> {
  const store = await readStore();
  const next = (store.site_event_counts[event] ?? 0) + 1;
  store.site_event_counts[event] = next;
  await writeStore(store);
  return { event, total: next };
}

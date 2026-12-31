-- Sovaris D1 Database Schema
CREATE TABLE IF NOT EXISTS demo_enquiries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  company TEXT NOT NULL,
  work_email TEXT NOT NULL,
  purpose TEXT NOT NULL,
  workflow TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_demo_enquiries_email_created
  ON demo_enquiries (work_email, created_at);

CREATE TABLE IF NOT EXISTS site_event_counts (
  event TEXT PRIMARY KEY,
  total INTEGER NOT NULL DEFAULT 0
);

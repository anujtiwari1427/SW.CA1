# SW.CA1 — Landing Page Fetcher List
**Source: Blueprint v2.11 | Compiled: July 2026**

> "Fetchers" = the pool of feature claims, stats, and hooks landing page copy should be built from — each one traceable to something actually built, not aspirational.

---

## 1. HERO-LEVEL HOOKS (pick 1–2 for above the fold)

- "Stop tracking GST, ITR, and TDS deadlines in your head — or in five different WhatsApp chats."
- "Your Gmail and WhatsApp, automatically turned into a compliance dashboard."
- "Built for CA firms. Runs on your own computer. Your client data never leaves the office."
- "One dashboard. Every client. Every deadline. Every missing document."

---

## 2. CORE VALUE PROPOSITIONS

| Prop | Backing detail |
|---|---|
| **Local-first, private by default** | Runs on the CA's own machine via Ollama; no data leaves the device for core processing |
| **Automatic intake** | Reads Gmail + WhatsApp continuously — both client messages and the CA's own replies |
| **AI does the reading, CA does the deciding** | AI categorizes, summarizes, extracts documents/dates — filing status and judgment calls stay manual |
| **Real deadline engine, not a spreadsheet** | Per-subtask due dates, auto-computed, auto-resetting each period |
| **Firm-wide visibility in one screen** | Compliance Overview grid — every client × every service × current status |
| **Works across the office** | Other computers view the same live dashboard over LAN — no install, no per-device copy |

---

## 3. FEATURE LIST (grouped by landing-page section)

### "Never miss a deadline"
- Active Subtask Deadline Engine — tracks the *actual next filing step* per client, not just a generic due date
- Deadline alerts fire from real per-subtask due dates + configurable alert windows
- Background sweep runs every 30 seconds
- Manual period override when a client's cycle needs correcting

### "Know what's missing before the client tells you"
- Document Status Tracking — auto-marks documents as received when they arrive by email/WhatsApp
- Missing-document alerts scoped to the exact subtask that needs them
- One-off document support for anything outside the standard checklist

### "A dashboard that thinks like a CA firm, not a generic CRM"
- Compliance Overview grid — clients as rows, services as dynamic columns
- Color-coded status: Complete / In Progress / Not Started / Deadline Alert / Docs Missing
- "Needs Attention" strip — top 5 most urgent items, firm-wide, ranked automatically
- Filter by status or by service in one click

### "The notification bell that's actually useful"
- 7 distinct alert types (deadline approaching, document missing, deadline missed, docs ready, client not contacted, new document received, conflict detected)
- Alerts dismiss per-instance — closing one doesn't silently suppress future real issues
- Click any alert → jumps straight to the relevant client/service panel

### "One unified client view"
- Every email and WhatsApp message — incoming and outgoing — in one client timeline
- AI-summarized conversations, expandable to full original message
- Auto-generated status history ("June 3 — GSTR-1 marked complete")
- Payments, documents, subtasks, and communications in a single profile page

### "No IT department required"
- One folder, one config file, one command to deploy (~1.5 hrs total setup)
- Add new services and document types from Settings — no coding
- Custom columns (dropdown/date/checkbox/text/number) added by the CA anytime
- PM2 keeps the system running automatically on boot

### "Multiple people, multiple accounts"
- Unlimited Gmail accounts, multiple WhatsApp numbers, monitored simultaneously
- Multiple staff can view the live dashboard from different desks over office wifi

### "Your data, your machine"
- SQLite database stored locally
- Optional Google Drive backup — live sync + nightly snapshot (roadmap)
- No cloud dependency required to operate

---

## 4. NUMBERS / STATS WORTH SURFACING

- **~1.5 hours** total deployment time, start to finish
- **7** notification/alert types covering deadlines, documents, and client contact
- **3-pass AI pipeline** per message (classify → summarize/extract → thread & resolve)
- **Every 30 seconds** — background deadline/alert sweep frequency
- **3 default service types** pre-built (GST, ITR, TDS), unlimited custom services supported
- Local model runs on **8–9 GB RAM** minimum — no high-end hardware required

---

## 5. DIFFERENTIATORS (vs. spreadsheets / generic CRM / manual tracking)

- Reads communications automatically — nothing to re-type into a tracker
- Deadline logic is per-subtask, not a single generic "due date" per client
- Status colors are consistent everywhere (grid, chips, summary bar) — one source of truth
- Local-first architecture — a genuine trust point for firms handling sensitive financial data
- Built *with* a practicing CA through live iterative testing, not designed in a vacuum

---

## 6. TRUST / PRIVACY MESSAGING

- "Runs on your computer. Your database never leaves your office unless you enable backup."
- "AI reads and organizes. It never files, pays, or decides on your behalf."
- "No login walls, no per-seat cloud accounts — access is controlled by your own office network."
  *(Note: currently no authentication layer — frame as "simple by design," not hide the tradeoff; login is on the roadmap)*

---

## 7. HONEST CAVEATS (do NOT overclaim on the landing page)

- Multi-device access is LAN-only — no remote/internet access outside the office network
- Some features are mid-rollout (Smart Alerts — 4/7 types live-confirmed, 3 pending retest as of this snapshot)
- Cloud backup (Google Drive sync) is not yet built — don't advertise as live
- No authentication yet — should be framed honestly, not hidden, if security-conscious firms ask

---

## 8. SUGGESTED LANDING PAGE STRUCTURE

1. Hero — one-line hook + "runs locally, built for CA firms" subhead
2. Problem — the manual tracking pain (spreadsheets, WhatsApp scroll-hunting, missed deadlines)
3. Solution — 3-4 feature blocks with screenshots (Compliance Overview grid, Notification Bell, Client Profile, Unified Inbox)
4. "How it works" — Intake → AI Processing → Dashboard, simplified 3-step version of Section 4 architecture
5. Trust/privacy section
6. Pricing tiers (Section 10 of blueprint — solo/small/mid-size)
7. Deployment simplicity — the 7-step, 1.5-hour table
8. CTA — demo request / contact

---

*Compiled from Blueprint v2.11. Re-pull this list after any milestone that changes feature status (esp. M12 Smart Alerts completion, M13 Cloud Backup) before finalizing landing copy.*

# Quinn's Task Queue - OpenClaw Dashboard

**Last Updated:** 2026-02-12 08:15 UTC  
**Status:** 🔴 ACTIVE - Keep working until complete

---

## Current Task (IN PROGRESS)

### Task 1: Connect Real Cost Tracking
**Priority:** HIGH  
**Estimated Time:** 30-60 minutes  
**Status:** 🟡 READY TO START

**Objective:**
Replace hardcoded cost data with real OpenClaw API usage from log files.

**Data Source:**
- `/home/node/.openclaw/workspace/logs/cost/*.jsonl` - Cost log files
- Parse JSONL, aggregate by day/model
- Calculate total costs (input + output + cache)

**Implementation:**
1. Create `/app/api/costs/route.ts` API endpoint
2. Read cost logs from filesystem (server-side only, no client exposure)
3. Return JSON: `{ today: { soni: 0.xx, qwen: 0.00, total: 0.xx }, week: {...}, month: {...} }`
4. Update `/app/metrics/page.tsx` to fetch from API
5. Update `/app/page.tsx` overview card to use real data

**Success Criteria:**
- Dashboard shows actual costs from OpenClaw logs
- Updates when new logs are written
- No external API calls (minimize cost)

**Blockers:** None (all data available locally)

---

## Task Queue (UP NEXT)

### Task 2: Projects View - Real Status
**Priority:** HIGH  
**Status:** ⏳ QUEUED

**Objective:**
Show actual project status from `/workspace/projects/*/README.md`

**Implementation:**
1. Create `/app/api/projects/route.ts`
2. Read all project README.md files
3. Parse status, next steps, timeline
4. Display in `/app/projects/page.tsx`

---

### Task 3: Quinn's Work Queue Display
**Priority:** HIGH  
**Status:** ⏳ QUEUED

**Objective:**
Show what Quinn is currently working on + task queue

**Data Source:**
- This file (`QUINN_TASKS.md`)
- Active session from `sessions_list`

**Implementation:**
1. Create component to display current task + queue
2. Show progress indicators
3. Add to Overview page

---

### Task 4: BAU Section
**Priority:** MEDIUM  
**Status:** ⏳ QUEUED

**Objective:**
Display all cron jobs, schedules, storage, compute metrics

**Data Source:**
- `/workspace/BAU/` directories
- OpenClaw cron API (via sessions or direct log parsing)
- Disk usage: `df -h`

**Implementation:**
1. Create `/app/bau/page.tsx`
2. Show active cron jobs with next run times
3. Show storage metrics
4. Show compute usage (if available)

---

### Task 5: Session Activity Feed
**Priority:** MEDIUM  
**Status:** ⏳ QUEUED

**Objective:**
Real-time feed of Botman & Quinn activity

**Data Source:**
- `sessions_list` with recent messages
- Session transcripts

**Implementation:**
1. Update Overview page activity section
2. Show last 10 activities from both agents
3. Timestamp, agent icon, action description

---

### Task 6: Auto-Refresh (30s)
**Priority:** LOW  
**Status:** ⏳ QUEUED

**Objective:**
Dashboard auto-updates every 30 seconds

**Implementation:**
1. Use `setInterval` or SWR with revalidate
2. Only refresh data endpoints (no full page reload)
3. Show "Last updated" timestamp

---

### Task 7: Vercel Google Auth
**Priority:** LOW (after core features)  
**Status:** ⏳ QUEUED

**Objective:**
Secure dashboard with Google authentication

**Implementation:**
1. Set up NextAuth.js
2. Configure Google OAuth provider
3. Protect all routes except login

---

## Completed Tasks

*(None yet - dashboard just started)*

---

## Notes

- **Cost Optimization:** All data access via filesystem reads or OpenClaw internal APIs (no external costs)
- **Deployment:** Push to GitHub → Vercel auto-deploys
- **Working Pattern:** Complete Task 1 → Report back → Get Task 2 assigned → Repeat
- **Communication:** Report blockers/questions immediately via WhatsApp through Botman

---

**Quinn: Start with Task 1 immediately. Report when complete.**

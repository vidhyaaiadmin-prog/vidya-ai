# Vidya AI — Launch Readiness Checklist

**Audit date:** 2027-01-01
**Live URL:** https://vidya-ai-lime.vercel.app
**Verdict:** 🟡 **LAUNCH AFTER FIXES**
**Working branch:** `fix/npm-audit-1` (safety backup: `pre-npm-audit-fix` at `fd77be3`)

---

## What this app is (5 lines)

1. **What:** AI study companion for Indian college students — Socratic doubt solving, quizzes, flashcards, planners, mock interviews, PYQ practice, analytics.
2. **Who uses it:** Students at partner colleges/institutions (B2B licensing), plus institution admins.
3. **Built with:** Next.js 14 (App Router) + TypeScript + Tailwind, Supabase (Auth + Postgres + RLS), Google Gemini Flash for AI.
4. **Hosted on:** Vercel (auto-deploys from `main`), Supabase cloud (Postgres + Auth).
5. **Revenue model:** Per-institution license — no student payments anywhere in the app.

---

## Fix #1 — npm audit (IN PROGRESS, not deployed)

### Step 1 — Safety branches created ✅
- `pre-npm-audit-fix` (points at `fd77be3`) — restore point if this goes wrong
- `fix/npm-audit-1` — working branch (no commit yet, changes in package-lock only)

### Step 2 — Which vulnerabilities affect the LIVE app vs dev tools?

**Live app (shipped to your users on Vercel):**
| Package | Before | After | Notes |
|---|---|---|---|
| `next` | critical | **still critical** | Patched the middleware auth-bypass (CVE-2025-29927) via 14.2.5 → 14.2.35. But ~27 other advisories remain that are **only** fixed in Next 15+ (major bump — needs your OK) |
| `postcss` | high | high | Fixed only by Next 15+ |
| `ai`, `@ai-sdk/*`, `zod`, `jsondiffpatch` | high | high | **`ai` has zero imports in `src/`.** Removing the package kills 8 high vulns at once — want me to? |
| `sharp` | high | high | Build-time image optimizer. Only fixed in sharp@0.35.6 (major bump — needs your OK) |

**Dev tools only (never reach your users):**
| Package | Severity | Risk to live app |
|---|---|---|
| `tar`, `cross-spawn` | critical | ✅ None — build-toolchain; node_modules doesn't deploy to Vercel runtime |
| `supabase` (CLI) | high | ✅ None — it's in devDependencies, never ships |
| `@next/eslint-plugin-next`, `@typescript-eslint/*`, `eslint-config-next`, `glob`, `minimatch` | high | ✅ None — lint/type-check tools |

### Step 3 — Next.js bump done
- `package.json`: `next: "14.2.5"` → `"14.2.35"` (patch, non-breaking)
- **No `--force`** used. No major version bumps without your approval.

### Step 4 — Build + behavior verification ✅
- `npx next build` → `✓ Compiled successfully` (local)
- Local server (`next start` on port 3099):
  - Public pages (`/`, `/login`, `/privacy`) → **200** ✅
  - Protected pages (`/home`, `/quiz`, `/doubt`, `/admin/users`) → **307** ✅
  - API (`/api/ai/doubt`, `/api/user/xp`, `/api/user/quiz-save`) anon POST → **401** ✅
- Database RLS unchanged — confirmed via MCP: 12 owner-lockdown policies still in force; `handle_new_user` search_path pinned to `public`
- **"One student can't see another's data"** — RLS is DB-side, untouched by Next upgrade. Phase 2 lockdown (commit `691142a`) still in effect.

### Step 5 — Audit before / after

| Severity | Before | After (local) | Change |
|---|---|---|---|
| Critical | 3 | 2 | ↓1 |
| High | 16 | 15 | ↓1 |
| Moderate | 2 | 0 | ↓2 |
| Low | 3 | 3 | — |
| **Total** | **24** | **20** | ↓4 |

**Why only a small drop:** The big Next middleware auth-bypass was closed (critical → patched), but the rest of the vulns all need **major-version bumps** to fix, which I deliberately did not do without your approval.

### Step 6 — Not deployed ✅
- Changes only in `fix/npm-audit-1` branch locally
- `main` is still `fd77be3` — Vercel is still serving the old (but already security-hardened) version
- Revert procedure: `git checkout main && git branch -D fix/npm-audit-1 && npm install` (package-lock auto-regens)

### What needs your decision before I can drop more vulns

| Action | Drops | Risk |
|---|---|---|
| **Remove `ai` package** (0 imports in src/) | 8 high | Very low — it's dead code |
| **Bump Next 14 → 15** | 27 advisories, ~15 high + 1 critical | Medium — `middleware.ts`, server-actions, image optimization, cookies API all get touched by 14→15. ~4 hours of smoke testing |
| **Bump `supabase` CLI 1.x → 3.x** | 1 critical (`tar`) | ✅ Zero — it's dev-only |
| **Bump `sharp` 0.x → 0.35** | 1 high | Low — used at build time for image optimization |

**Tell me which of these you want, and I'll run them one by one.**

---

## A. Where do /terms, /refund-policy, /contact, /delete-account redirect?

**Proof:** [src/middleware.ts:19](src/middleware.ts#L19) has `PUBLIC_PATHS = ['/', '/login', '/onboarding', '/privacy', '/offline', '/auth', '/sw.js']`. Any path not in this list and not `/api/*` gets redirected to `/login` (307).

So those 4 paths redirect to `/login` — they don't exist AND even if they did, the middleware would block anonymous visitors.

**Will new legal pages open without login?** Not by default. For a `/terms` page to be visible to logged-out visitors, it needs:
1. A page file at `src/app/(public)/terms/page.tsx` (or similar), AND
2. `/terms` added to the `PUBLIC_PATHS` array in middleware.ts.

If only step 1 is done, visitors to `/terms` will be bounced to `/login` — which is broken: you can't read the Terms before signing up.

---

## B. PASS / FAIL / NOT CHECKED table

| Check | Result | Proof |
|---|---|---|
| **Main user journeys work** | ⚠️ **NOT CHECKED** | Load sim built (`drafts/sim/sim.sh`) but never run. I can't log in as a real student — you type your own password. Manual verification needed. |
| **Backup restore test** | ❌ **FAIL** | Supabase takes daily backups automatically (confirmed in Dashboard → Database → Backups), but **a restore has never been performed.** Untested backups aren't backups. |
| **Undo plan** | ✅ **PASS** | Vercel keeps every prior deployment. Dashboard → Deployments → pick last known good → "Promote to Production" (30 seconds, no rebuild). Zero data loss, zero config needed. |
| **Speed on a cheap phone** | ⚠️ **NOT CHECKED** | No Lighthouse run in this audit. First-load JS is 87.6 kB (measured from the build output just now) which is healthy, but Slow-3G response time was not measured. |
| **AI spending limit + alerts** | ❌ **FAIL** | Cost cap exists in code (`DAILY_COST_CAP_USD` in [src/lib/security.ts](src/lib/security.ts)) and was fixed server-side today. **But Google Cloud Billing alerts for the Gemini project are not configured** — if the in-app cap is bypassed (bug or abuse), there's no external alert. |
| **Error alerts** | ❌ **FAIL** | Sentry is wired in code (`sentry.client.config.ts`, `sentry.edge.config.ts`, `sentry.server.config.ts`) but **no notification channel (email/Slack) is set up on sentry.io.** Errors are captured but nobody gets paged. |
| **Under-18 users + parental consent** | ❌ **FAIL** | **Critical legal gap.** India's DPDP Act 2023 requires verifiable parental consent for anyone under 18. The signup flow in `/onboarding` asks for name/institution but has no DOB field and no parental-consent step. B2B college model *probably* skews 18+ but you can't *guarantee* it. |

---

## C. What data do we store about students?

Inventory of all 14 tables that touch student data:

### 🔴 Personally identifiable (must delete on request)
| Table | PII columns |
|---|---|
| `users` | email, phone, name, avatar_url, major, semester, goal, language, city, state |

### 🟡 User-generated content (must delete on request)
| Table | What it contains |
|---|---|
| `doubt_sessions` | Chat transcripts with the AI (`messages` JSON) |
| `quizzes` | Questions, their answers, scores, exam name/year |
| `flashcards` | Front/back text, deck names, review schedule |
| `study_plans` | Exam they're preparing for, hours/day, plan text |
| `career_roadmaps` | Their goal, skills, roadmap text |
| `interview_sessions` | Role, transcript, score, feedback |
| `user_certifications` | Title, provider, quiz score |

### 🟢 Progress stats (delete the link, optionally anonymize and keep aggregates)
| Table | What it contains |
|---|---|
| `user_progress` | XP, level, streak, totals — can be deleted; not useful after user leaves |
| `xp_events` | Individual XP award events |
| `daily_snapshots` | Per-day activity counts |
| `flashcard_reviews` | SM-2 spaced-repetition grades |
| `user_achievements` | Which badges earned |

### 🟠 Usage & cost logs (KEEP for business records, ANONYMIZE the user_id)
| Table | Why keep |
|---|---|
| `ai_usage_logs` | Billing record (cost_usd, cost_inr, tokens per call). You have a legitimate business-record interest here; set `user_id = NULL` on deletion so the cost aggregate survives but nothing links back to the person |

### What a proper "delete my account" flow should do

```
1. Mark users.is_active = false, clear email/name/phone/avatar_url
2. DELETE FROM doubt_sessions, quizzes, flashcards, flashcard_reviews,
                study_plans, career_roadmaps, interview_sessions,
                user_certifications, user_progress, xp_events,
                daily_snapshots, user_achievements
   WHERE user_id = <id>
3. UPDATE ai_usage_logs SET user_id = NULL WHERE user_id = <id>
4. Supabase Admin API: delete the auth user (removes auth.users row + tokens)
```

This is the API route I'd build for fix #3 (blocker). ~45 minutes, needs your OK.

---

## Launch checklist (original section — still current)

| # | Check | Result | Severity |
|---|---|---|---|
| 1.1 | Main features work end-to-end | ⚠️ NOT CHECKED | High |
| 1.2 | Build compiles cleanly | ✅ PASS (with 14.2.35) | — |
| 1.3 | Tests pass | ⚠️ NOT CHECKED (no test suite) | Medium |
| 1.4 | No secrets in code / git | ✅ PASS | — |
| 1.5 | One user can't see another's data | ✅ PASS | — |
| 1.6 | Admin pages locked | ✅ PASS | — |
| 1.7 | Input validation on every API | ✅ PASS | — |
| 1.8 | Rate limiting | 🟡 PARTIAL (in-memory) | Medium |
| 1.9 | HTTPS enforced | ✅ PASS | — |
| 1.10 | Security headers | ✅ PASS | — |
| 1.11 | No serious package vulns | 🟡 IMPROVING (24 → 20; was fix #1) | **Blocker** |
| 1.12 | Database rules + indexes | ✅ PASS | — |
| 1.13 | Backup restore tested | ❌ FAIL | Medium |
| 1.14 | Payments | ➖ N/A | — |
| 1.15 | Speed on cheap Android | ⚠️ NOT CHECKED | Medium |
| 1.16 | Works on mobile + desktop | 🟡 LIKELY PASS | Low |
| 1.17 | Loading / empty / error states | 🟡 PARTIAL | Medium |
| 1.18 | Privacy page live | ✅ PASS | — |
| 1.19 | Terms / refund / contact / delete pages | ❌ FAIL | **Blocker** |
| 1.20 | Way to delete data | ❌ FAIL | **Blocker** |
| 1.21 | Known costs per paid service | 🟡 PARTIAL | Medium |
| 1.22 | Live keys vs test keys | ⚠️ NOT CHECKED | High |
| 1.23 | Email deliverability | ⚠️ NOT CHECKED | High |
| 1.24 | Page titles + favicon | ✅ PASS | — |
| 1.25 | Analytics | ❌ FAIL | Low |
| 1.26 | Rollback plan | ✅ PASS | — |
| 1.27 | **Under-18 / parental consent** | ❌ FAIL | **Blocker (Legal)** |

---

## Top 5 fixes — updated after fix #1

1. ~~`npm audit fix`~~ → **In progress** (24 → 20 vulns on fix/npm-audit-1 branch, not deployed). Major bumps still need your OK.
2. **Add /terms, /refund-policy, /contact, /delete-account pages** + add their paths to `PUBLIC_PATHS` in middleware.
3. **Add data-deletion endpoint + profile button** (per C above).
4. **Fix `error.tsx` theme** — swap `bg-navy` → `bg-page` so error page isn't dark.
5. **Supabase Dashboard toggles** — leaked-password protection + sign-in rate-limit.

---

## Stop. Waiting for your call on:

- **Merge `fix/npm-audit-1` to main?** (drops the critical Next middleware CVE, no risk)
- **Remove the unused `ai` package?** (drops 8 more high vulns)
- **Bump Next 14 → 15?** (drops most of the remaining vulns, ~4 hours of smoke testing)
- **Bump `supabase` devDep 1.x → 3.x?** (drops the other critical, zero user-facing risk)
- **Move on to fix #2, #3, or something else?**

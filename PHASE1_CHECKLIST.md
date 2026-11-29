# PanaHome — FYP Phase-I Checklist

> Phase-I evaluation: end of Dec 2026 / beginning Jan 2027 (after final exams).
> Requirement: First 5 chapters of FYP document + ~30% implementation (coded interfaces + 1–2 major features).
> Project Description Form (Google Form) must be filled by Team Leader before Friday night.

---

## PART A — Phase-I Documentation (First 5 Chapters)

| # | Chapter | Key Contents | Owner | Status |
|---|---------|--------------|-------|--------|
| 1 | Introduction | Background, problem statement, objectives, scope, significance, target users | Team | ☐ |
| 2 | Literature Review / Related Work | Competitor analysis (Zameen, OLX, Graana), AR/VR research, AI in real estate | Team | ☐ |
| 3 | Methodology / System Analysis | Feasible study, requirements (functional/non-functional), use cases, user roles | Team | ☐ |
| 4 | System Design | Architecture, tech stack, DB ERD, UML (use case/sequence), UI wireframes | Team | ☐ |
| 5 | Implementation (Phase-I progress) | 30% work done, coded interfaces, 1–2 major features, screenshots | Team | ☐ |

**Documentation deliverables:**
- ☐ FYP Phase-I document (Word/PDF) following university template
- ☐ Screenshots of implemented UI (all panels)
- ☐ ERD + UML diagrams
- ☐ Project Description Form submitted (Team Leader) — https://forms.gle/RK9rEsePNKkNmAtu8

---

## PART B — 30% Implementation

### B1. Coded Interfaces (UI + Navigation) — already mostly done
- ☐ Auth: login, signup (role select), forgot-password
- ☐ Role selection + role-based navigation
- ☐ Buyer screens: home, property details, favorites, history, schedule appointment, complaint centre, AR walkthrough (UI), AR furniture (UI), profile, AI assistant (UI)
- ☐ Seller screens: dashboard, add-property (5 steps), edit-property, analytics (UI), availability settings, capture checklist, AR capture (camera UI), history, profile
- ☐ Admin screens: dashboard, property approvals, user management, complaint management, profile
- ☐ Common components: Button, Card, Input, Loader, PropertyCard, PropertyList
- ☐ Settings context + theme

### B2. Major Features (end-to-end, real DB) — pick 1–2 for demo
- ☐ **Auth + Role-based access** (signup with role → profile, login → session, logout) — *fix role metadata + onAuthStateChange profile fetch*
- ☐ **Property listing flow** (seller create property → DB; buyer browse/detail/favorites real DB) — *fix `status: 'not_started'` → `'pending'`*
- ☐ Favorites add/remove (real DB)
- ☐ (Optional) Blur detection demo on capture camera
- ☐ (Optional) Availability + appointment booking demo

### B3. Supporting / Infra
- ☐ Supabase migrations applied (core + RLS)
- ☐ `.env` configured (SUPABASE_URL, ANON_KEY)
- ☐ Seed data: 2–3 sample properties in DB
- ☐ Navigation + typed routes working on device
- ☐ No crash on startup (auth state handling)

---

## PART C — Team Scope Division

### Member 1 (You) — AR/AI/Availability features
UI + stubs for Phase-I; full impl in Phase-II:
- ☐ AR Walkthrough (UI done; real ViroScene Phase-II)
- ☐ AR Furniture Placement (UI + 3D models; real AR Phase-II)
- ☐ Blur Detection (service stub; demo optional Phase-I)
- ☐ Price Prediction Model (service + API; model training Phase-II)
- ☐ Availability (UI done; end-to-end optional Phase-I)

### Member 2 — UI & Frontend polish
- ☐ All screens visual consistency, styling, responsiveness
- ☐ Forms validation, loading/empty states
- ☐ Navigation guards, error handling UI

### Member 3 — Backend & Data
- ☐ Supabase schema + RLS verification
- ☐ Auth flow end-to-end (role metadata fix)
- ☐ Property CRUD + favorites end-to-end
- ☐ Seed data + API integration

---

## PART D — Not Required for Phase-I (Phase-II)
- Actual AR rendering (ViroScene, cube map, furniture AR)
- AI models (blur real, price model training, fake-image detection)
- Voice search backend, in-app messaging, analytics charts backend
- Full admin operations (approval logic can be mock)

---

## Quick Status Snapshot (current codebase)
| Area | Status |
|------|--------|
| UI screens (all panels) | ✅ Coded |
| Auth service | ⚠️ Role/profile bugs to fix |
| Property service | ⚠️ Status enum bug |
| Supabase integration | ✅ Client + migrations |
| AR capture backend | ⚠️ UI only |
| AI / voice / analytics | ❌ Stubs only |
| Documentation | ❌ Not started |

---

## Phase-I Done Definition (check before eval)
- ☐ First 5 chapters document complete & reviewed
- ☐ Project Description Form submitted
- ☐ All UI screens runnable without crash
- ☐ At least 1 major feature working end-to-end (Auth OR Property listing)
- ☐ Demo data loaded
- ☐ Presentation slides (optional) ready
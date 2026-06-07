# PrepRoute — Test Management Application

A 5-page test-management web app built for the PrepRoute frontend assignment. Admins log in, create tests (subject, topics, marking scheme), add MCQ questions, and preview & publish — all wired to the provided staging API.

**Tech:** React 18 · TypeScript · Vite · TanStack Query · Axios · React Hook Form + Zod · Tailwind CSS · React Router.

---

## ✨ Features

| Page | What it does |
|------|--------------|
| **Login** | `userId` + password, Zod-validated, JWT stored in `localStorage`, inline error handling. |
| **Dashboard** | Lists all tests with **search**, **status filter**, and **client-side pagination**. Row actions: edit (modal), add questions, preview, delete (with confirm). |
| **Create Test** | Full-page wizard step: type tabs (Chapter Wise / PYQ / Mock), **dependent** Subject → Topic → Sub-topic dropdowns, difficulty, marking-scheme steppers, auto-computed total marks. |
| **Edit Test** | The same form in a modal, pre-filled, saving via `PUT`. |
| **Add Questions** | MCQ editor with 4 options + correct-answer radio, solution, per-question settings, and a live "Question creation" side panel. Saves via **bulk** create. |
| **Preview & Publish** | Read-only review (correct option highlighted) + **Publish Now / Schedule** with a "Live Until" expiry. |

Plus: protected routes, global 401 → auto-logout, toast notifications, responsive layout, and a **Test Tracking** view of live/scheduled tests.

---

## 🚀 Getting started

```bash
# 1. Install
npm install

# 2. Configure env (already points at the staging API by default)
cp .env.example .env

# 3. Run
npm run dev          # http://localhost:5173

# 4. Production build
npm run build && npm run preview
```

### Test credentials
```
User ID:  vedant-admin
Password: vedant123
```

### Environment
| Variable | Description |
|----------|-------------|
| `VITE_API_BASE_URL` | API base URL (defaults to the staging backend). |

---

## 🗂️ Project structure

```
src/
  api/            Thin Axios functions per resource (auth, tests, questions, reference)
  components/     Reusable UI (Button, Input, Select, Modal, Stepper, layout shell…)
  context/        AuthContext (token + user, persisted)
  features/       One folder per page (auth, dashboard, test-editor, questions, preview, tracking)
  hooks/          TanStack Query hooks (useTests, useQuestions, useReference…)
  lib/            axios instance + interceptors, query client, storage
  schemas/        Zod schemas (single source of truth for form types)
  types/          Domain & API types
  utils/          Constants (enums) + helpers (marks, dates, errors)
```

---

## 🧱 Technical decisions

- **Axios + TanStack Query (over plain Axios state).** Axios is the HTTP layer (one configured instance with auth + 401 interceptors). TanStack Query owns server state — caching, loading/error, and **automatic cache invalidation** after mutations — which is exactly where the "API integration" weight of this task lives, with far less boilerplate than hand-rolled reducers.
- **React Hook Form + Zod.** Each Zod schema is the single source of truth: it validates *and* infers the TypeScript form type (`z.infer`), so forms can't drift from their types.
- **Context for auth only.** Auth is the one piece of genuinely global, non-server state, so it lives in a small Context; everything else is server state in Query. No heavyweight global store needed.
- **Names in, IDs out — handled at the edges.** The API **accepts UUIDs** for `subject`/`topics`/`sub_topics` on write but **returns names** on read. The form works in human-readable names (great for display and edit pre-fill) and resolves them to UUIDs only at submit time, keeping the rest of the app name-based.
- **Bulk question flow.** Questions are drafted client-side, created in one `POST /questions/bulk`, then linked back to the test via `PUT /tests/:id` with recomputed totals — matching the documented endpoints and the wizard UX.
- **Robust API envelope handling.** A single `unwrap()` tolerates both the documented `{ success, data }` and the live `{ status, message, data }` shapes, and the publish call **omits** empty date fields (the API rejects `null` dates).
- **Path alias `@/`** for clean imports and a feature-folder layout that scales.

---

## 🔌 API endpoints used

`POST /auth/login` · `GET /tests` · `GET /tests/:id` · `POST /tests` · `PUT /tests/:id` · `DELETE /tests/:id` · `GET /subjects` · `GET /topics/subject/:id` · `GET /sub-topics/topic/:id` · `POST /sub-topics/multi-topics` · `POST /questions/bulk` · `POST /questions/fetchBulk`

Publishing is a `PUT /tests/:id` status change (`live` / `scheduled`).

---

## 🚢 Deployment (Vercel)

`vercel.json` is included with an SPA rewrite. Import the repo into Vercel, set `VITE_API_BASE_URL`, and deploy — build command `npm run build`, output `dist`.

---

## ✅ Verified

The full flow — **login → create → add questions → publish → delete** — has been verified end-to-end against the live staging API. `npm run build` is type-clean.

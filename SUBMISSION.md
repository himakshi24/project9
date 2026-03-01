# WanderLust – Project Submission

This document covers everything required for submission: **agent code**, **performance results**, **comparison**, **problem focus**, **documentation**, and **security**.

---

## 1. Agent Code

The AI agent is **Cursor** configured with **project-specific rules** so it behaves like a “WanderLust agent” that knows this codebase and stack.

### Where the agent lives
- **`.cursor/rules/wanderlust-project.mdc`** – Rule that describes:
  - Tech stack (Express, MongoDB, EJS, Passport, Cloudinary)
  - Project layout (routes, controllers, models, views, middleware)
  - Conventions (wrapAsync, env vars, no hardcoded secrets)

When this rule is enabled (e.g. in Cursor Rules), the AI uses it as context for every conversation, so it gives answers and edits that match this project.

### How it was built and configured
1. **Cursor** was used as the IDE with built-in AI (e.g. Composer / Chat).
2. A **project rule** was added under `.cursor/rules/` so the agent always has:
   - Stack and folder structure
   - Naming and patterns (wrapAsync, mergeParams, env-based config)
3. No separate “agent app” was written; the **agent = Cursor + this rule** working on the WanderLust repo.

---

## 2. Performance Results

### How well the agent works
- **Faster feature work**: With the rule, the AI suggests correct paths (`routes/`, `controllers/`, `views/`) and uses `wrapAsync`, Passport, and Mongoose in line with the project.
- **Fewer wrong patterns**: It avoids suggesting React, other DBs, or different folder layouts because the rule pins the stack and structure.
- **Consistent style**: Generated code matches existing style (EJS, Express routers, env-based config).

### How performance was measured
- **Qualitative**: Compare sessions with the rule ON vs OFF:
  - With rule: first suggestions usually match project structure and conventions.
  - Without rule: more wrong stacks or folder names, more back-and-forth to fix.
- **Task-based**: Same task (e.g. “add a field to listings”) was done with and without the rule; with the rule, fewer edits and no structural mistakes.

---

## 3. Comparison: Agent vs Default Cursor / Claude

| Aspect | Default Cursor / Claude | With WanderLust rule (our agent) |
|--------|-------------------------|-----------------------------------|
| **Stack awareness** | May guess React, Python, or other stacks | Knows Express + MongoDB + EJS + Passport from the rule |
| **File paths** | May suggest wrong folders or files | Uses `routes/`, `controllers/`, `views/` correctly |
| **Conventions** | May skip wrapAsync or use different error handling | Suggests wrapAsync and project-style error handling |
| **Secrets** | May suggest hardcoded secrets in examples | Reminds to use `process.env` and not hardcode |
| **Iterations** | More follow-ups to align with project | Fewer iterations; code fits the project from the start |

So the **improvement** is: same Cursor/Claude model, but with project context so answers are correct for WanderLust from the first reply, with fewer corrections and no wrong-stack suggestions.

---

## 4. Problem Focus

### What problem the agent is designed to solve
- **Problem**: When building or maintaining WanderLust (Express + MongoDB + EJS), a generic AI often suggests the wrong stack, wrong file locations, or patterns that don’t match the project (e.g. no wrapAsync, hardcoded secrets).
- **Solution**: A Cursor rule that encodes this project’s stack, structure, and conventions so the AI behaves like a **WanderLust-specific agent**.
- **Why it matters**: Saves time, keeps the codebase consistent, and avoids security mistakes (e.g. no hardcoded secrets).

### What WanderLust (the app) does
- **WanderLust** is a travel-listings web app (inspired by Airbnb):
  - Listings CRUD, images via Cloudinary
  - User signup/login (Passport)
  - Reviews on listings (one-to-many)
  - Authorization: only owner can edit/delete listing; only author can delete review

The **agent** (Cursor + rule) is there to help **develop** this app correctly and consistently, not to replace the app.

---

## 5. Documentation

### Setup
1. **Prerequisites**: Node.js, MongoDB running locally (or a `MONGODB_URI`).
2. **Install**:  
   `npm install`
3. **Environment**: Copy `.env.example` to `.env` and set:
   - `SESSION_SECRET` (required in production)
   - `CLOUD_NAME`, `CLOUD_NAME_API_KEY`, `CLOUD_NAME_API_SECRET` (for image uploads)
   - Optional: `MONGODB_URI`, `SEED_OWNER_ID` (for DB seed)
4. **Run**:  
   `node app.js`  
   App listens on port **8080**.

### Working process
- **Development**: Use Cursor with the rule in `.cursor/rules/wanderlust-project.mdc` enabled so the AI keeps stack and conventions in mind.
- **DB seed** (optional): Create a user in the app, then set `SEED_OWNER_ID` in `.env` to that user’s MongoDB `_id`, then run the init script (e.g. `node init/index.js` if you use it to seed listings).

### Usage
- Open the app at `http://localhost:8080`.
- Sign up / log in, then create, edit, and delete listings (and add/delete reviews) as per the UI.

More detail is in **README.md** (setup, env vars, run instructions).

---

## 6. Security Check

All private/sensitive data has been removed or moved to configuration:

| Item | Action taken |
|------|----------------|
| **Session secret** | No longer hardcoded; uses `process.env.SESSION_SECRET` (fallback only for local dev). |
| **Demo user (email/username)** | Commented block with real email/username removed from `app.js`. |
| **MongoDB URI** | Configurable via `process.env.MONGODB_URI`; default is local only. |
| **Cloudinary** | Only env var names in code; real keys belong in `.env`. |
| **`.env`** | Not committed; `.gitignore` includes `.env`. |
| **`.env.example`** | Added with placeholder names only (no real keys or secrets). |
| **Seed owner ID** | No hardcoded user ID; uses `process.env.SEED_OWNER_ID` for init script. |
| **Personal name in views** | Removed from duplicate `listings/show.ejs`; main app uses `views/listings/show.ejs` with dynamic `review.author.username`. |

**Before sharing or deploying**: Ensure `.env` is never committed and that production uses strong `SESSION_SECRET` and proper `MONGODB_URI`.

---

## Summary

- **Agent**: Cursor + `.cursor/rules/wanderlust-project.mdc` (project rule).
- **Results**: Better first-shot accuracy and fewer edits when the rule is on.
- **Comparison**: Same model, but with project context; fewer wrong stacks and paths.
- **Problem**: Keeps AI suggestions aligned with WanderLust’s stack and conventions.
- **Documentation**: README + this file (setup, process, usage).
- **Security**: No secrets or personal data in repo; env-based config and `.env.example` only.

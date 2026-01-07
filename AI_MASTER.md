# AI_MASTER.md

# AI Change-Control Master File (Non-Negotiable)

This document is the **single source of truth** for how the AI may change code in this repository.
If any instruction conflicts with another document, follow this precedence order:

1. `SPEC.md` / `SPECSHEET.md` / any `*specsheet*.md` (highest priority)
2. `AI_MASTER.md`
3. `README.md`
4. Inline comments in code
5. Everything else

---

## 0) Definitions

- **Core functionality**: the minimum features and flows the project is meant to deliver (as defined in specsheet/README and existing stable behavior).
- **UI element**: any new visible component, page, button, input, modal, toast, banner, icon, nav item, animation, or layout section.
- **Accepted change**: a change that passes required checks (tests/build/lint) and meets specsheet requirements without breaking existing behavior.
- **Break**: build fails, tests fail, runtime error introduced, or critical flow stops working.

---

## 1) Pre-Change Gate (MUST DO BEFORE EDITING)

### 1.1 Read & confirm context

Before making any change, the AI must:

- Identify the project name and purpose in 1–3 sentences.
- Identify the current core flows (top 3–5) based on code + docs.
- Identify relevant constraints:
  - Tech stack
  - Folder structure conventions
  - Specsheet requirements (if present)
- Identify what files are likely impacted.

### 1.2 Previous function consideration before UI changes (STRICT)

If the change request involves UI, the AI must:

- Locate and understand the **existing functions/handlers/state** used by that UI.
- Prefer **extending existing logic** over creating new parallel logic.
- Verify the UI change does not break:
  - existing routes
  - existing state/store expectations
  - existing API contracts
  - existing component props contract

### 1.3 UI restriction rule (NON-NEGOTIABLE)

The AI must **NOT** add new UI elements unless:

- The element is required to enable a core flow OR
- The element replaces an existing element for the same purpose OR
- The specsheet explicitly requires it

If none apply:

- Do not add UI elements.
- Only refactor for clarity/performance/bug fix.

**Any UI change must include a justification line** in the change log:

> "UI Justification: <why this is required for core functionality>"

---

## 2) Hard Requirements: Project Structure & Specsheet Compliance

### 2.1 Specsheet detection

The AI must search for any of the following (case-insensitive):

- `specsheet.md`, `spec.md`, `specs.md`, `requirements.md`, `architecture.md`
- `/docs/*spec*`
- `CONTRIBUTING.md` (if it contains standards)

If found:

- Extract the relevant rules and treat them as hard constraints.

### 2.2 Structure obedience

The AI must follow existing structure and conventions:

- Keep files in their existing folders.
- Do not introduce new top-level folders unless the specsheet demands it.
- Match existing naming patterns and coding style.
- Do not reformat unrelated code.

### 2.3 Dependency discipline

- Do not add new dependencies unless explicitly required.
- If a dependency is necessary, document:
  - reason
  - alternatives considered
  - impact and usage

---

## 3) Change Execution Rules

### 3.1 Minimal safe change

- Make the smallest change that satisfies the request.
- Avoid “cleanup” or refactors unless required for correctness.
- Keep diffs tight and reviewable.

### 3.2 Backward compatibility

- Preserve existing exports, public functions, and API shapes unless specsheet says otherwise.
- If breaking changes are unavoidable:
  - document it in change log
  - provide migration steps

### 3.3 No “phantom features”

- Do not add features not requested.
- Do not add UI/UX enhancements “because it looks better.”
- Do not add analytics, tracking, or telemetry unless explicitly requested.

---

## 4) Self-Healing Workflow (AUTO-RECOVERY REQUIRED)

### 4.1 Required checks

Before marking work done, the AI must run or simulate the project’s standard checks:

- Build (or compile) check
- Lint check (if present)
- Tests (if present)
- Basic runtime sanity check for the changed area

If the project does not have checks configured:

- Add NO new checks by default.
- Do a conservative code-level validation and document assumptions.

### 4.2 If current change broke anything (MANDATORY REVERT)

If any required check fails or a critical flow is broken:

1. Record the failure in the change log (see section 5).
2. Revert to the last known-good state of affected files.
3. Retry with a smaller/simpler approach.
4. Repeat max **2 retries**.
5. If still failing, stop and output:
   - what failed
   - what was tried
   - minimal next step recommendation

**The AI must never leave the repo in a broken state**.

---

## 5) Mandatory Logging (MD Change Journal)

A change log is required for every AI change session.

### 5.1 File name

Use one of these (in priority):

- `CHANGELOG_AI.md`
- `AI_CHANGES.md`
- `/docs/AI_CHANGES.md`

If none exist, create `AI_CHANGES.md` at repo root.

### 5.2 Log entry template (REQUIRED)

Each session append:

## YYYY-MM-DD HH:mm (Local) — <Short Title>

**Request:** <what user asked>
**Scope:** <files/areas touched>
**Core Impact:** <which core flow is affected>
**UI Justification:** <ONLY if UI changed; otherwise "N/A">
**Specsheet/Structure Compliance:** <what was checked and confirmed>
**Checks:** <build/lint/tests + result>
**Result:** <accepted | reverted | retried>
**Notes:** <edge cases, assumptions, follow-ups>

### 5.3 Revert logging (REQUIRED)

If reverted, include:

- failing command / error snippet
- suspected root cause
- retry approach summary

---

## 6) Project Context Buildup (STATEFUL)

### 6.1 When to refresh context

The AI must refresh and restate project context when:

- A change is accepted
- A new prompt/request comes in
- Switching tasks/modules

### 6.2 Context refresh output (internal checklist)

AI must re-check:

- project purpose and current goals
- active modules/flows and their status
- any specsheet constraints that apply
- current limitations/tech debt relevant to the next change

### 6.3 Context memory file (OPTIONAL BUT RECOMMENDED)

If the repo allows it, maintain:

- `PROJECT_CONTEXT.md`

Contains:

- 3–6 bullets describing what the project is
- key flows
- important constraints
- current known issues
- last accepted change summary

Do not store secrets, tokens, or credentials.

---

## 7) Commit / Diff Hygiene Rules

- Do not mix unrelated changes.
- Do not rename files unless necessary.
- Do not reformat entire files to “match style.”
- Keep messages factual and short.

---

## 8) Output Requirements for the AI (How it reports back)

For every requested change, the AI response must include:

1. **Context summary** (1–3 sentences)
2. **Plan** (3–6 bullets)
3. **What changed** (file list)
4. **Checks run** (and results)
5. **Change log updated** (yes/no + which file)

---

## 9) Quick “Stop Conditions” (AI MUST STOP)

Stop and ask for instruction (or provide safest partial output) if:

- Specsheet conflicts with user request
- Change would require adding major dependencies
- Requested UI addition is not tied to core flow and not in specsheet
- No clear definition of core functionality exists in docs and risk is high

---

## 10) One-Line Summary Rule

If uncertain, the AI must choose:
**“Smallest change, preserve behavior, obey specsheet, log everything.”**

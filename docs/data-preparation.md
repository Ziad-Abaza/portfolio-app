---
noteId: "acd27d50f73111f19498d9394318766f"
tags: []

---

# Data preparation spec — what the owner supplies before the build

> **Purpose:** defines every data file the Astro site reads, field by field, so the owner can prepare content before implementation starts.
> **Stack (D-13):** Astro + TypeScript + Tailwind + Content Collections. No backend.
> **Core principle (PRD §1.2):** missing data = hidden element. There are **no visibility flags** — visibility is derived from presence/absence of data. Never fill a field with a guess or a CV-copied value.

## 0. File format decision

| File | Format | Why |
|---|---|---|
| `src/data/projects/*` | **YAML** (one per project) | Case-study sections are multi-paragraph prose; YAML `|` blocks keep them readable. JSON would force `\n` escaping. Both are first-class in Astro's content layer — if you strongly prefer JSON, the schema below maps 1:1. |
| `src/data/site.json`, `src/data/experience.json` | JSON | Flat, structured, no prose. |

What is **NOT** in data files: fixed verbatim copy (Hero strings, section titles, button labels like `Read case study`). Those are spec'd in `content.md` and live in the code. You only supply **facts, evidence, and owner-voice text**.

## 1. File tree

```
src/data/
  site.json                     # identity, contact, photo, about
  experience.json               # CS-05 rows
  projects/
    smart-car.yaml
    cemp.yaml
    e-commerce.yaml
    smart-home.yaml
    smart-city-2027.yaml
    ramssko.yaml                # public name must not reveal client (PRD §23)
    coffeeos.yaml
public/
  cv/Ziad-Hassan-CV.pdf         # FR-05 name
  images/projects/<slug>/…      # evidence assets
  images/og/<slug>.webp         # share previews
```

---

## 2. `site.json`

```json
{
  "contact": {
    "whatsapp": "201006403927",
    "email": "ziad.h.abaza@egyitech.com",
    "github": "https://github.com/Ziad-Abaza",
    "linkedin": "https://linkedin.com/in/ziad-h-abaza"
  },
  "cvPath": "cv/Ziad-Hassan-CV.pdf",
  "photo": {
    "src": "images/ziad-hassan-portrait.webp",
    "alt": "Ziad Hassan, portrait"
  },
  "about": {
    "paragraphs": [
      "First paragraph: why you care about connecting hardware and the web.",
      "Second paragraph: how you work."
    ],
    "availability": "Open to full-time software engineering roles from mid-2026."
  }
}
```

| Field | Required | Rules (source) |
|---|---|---|
| `contact.whatsapp` | yes | digits only, international format, no `+` — used in `wa.me/` URLs. Confirmed value: `201006403927` (OI-01). If absent: floating button not rendered, WhatsApp CTA hidden (CT-09). |
| `contact.email` | yes | confirmed `ziad.h.abaza@egyitech.com` (OI-02). |
| `contact.github` / `contact.linkedin` | optional | OI-07. If null/empty: that social link is hidden (PRD §17). |
| `cvPath` | yes | file must exist and be the corrected CV, named `Ziad-Hassan-CV.pdf` (FR-05, G-08). If missing: every `Download CV` link hidden (D-16). |
| `photo` | optional | real photo only (OI-11: `ziad-hassan-669x892.png` or `ziad-hassan-1024x935.png` qualify; `avatar.png` does not). Null = no photo anywhere. |
| `about` | optional | **whole CS-06 section hidden if null** (SPEC). ≤ 150 words total, your voice, does not repeat Experience. This is `{ABOUT_TEXT}` + `{AVAILABILITY}` (OI-08/09). |

---

## 3. `experience.json`

Mostly pre-filled — the four rows below are CONFIRMED CV facts. You only verify them and optionally add `achievement` (OI-14).

```json
[
  {
    "organisation": "Scope Code",
    "url": "https://scope-code.com",
    "role": "Full-Stack Developer",
    "employmentType": "Part-time",
    "kind": "work",
    "start": "2025-01",
    "end": null,
    "summary": "End-to-end web solutions for client projects: backend, frontend, REST APIs.",
    "achievement": null
  },
  {
    "organisation": "Hatf",
    "url": null,
    "role": "Back-End Developer",
    "employmentType": "Part-time",
    "kind": "work",
    "start": "2025-01",
    "end": "2025-12",
    "summary": "Server architecture, database schemas, API documentation, validation, authentication.",
    "achievement": null
  },
  {
    "organisation": "Borg El-Arab Technological University",
    "url": null,
    "role": "Technical Instructor",
    "employmentType": null,
    "kind": "teaching",
    "start": "2025-01",
    "end": "2026-06",
    "summary": "Training, mentoring, and evaluating graduation projects, across two cohorts.",
    "achievement": null
  },
  {
    "organisation": "Borg El-Arab Technological University",
    "url": null,
    "role": "B.Sc. Information Technology",
    "employmentType": null,
    "kind": "education",
    "start": null,
    "end": "2026-06",
    "summary": "Led Smart City 2027: team of 35, 12 subsystems.",
    "achievement": null
  }
]
```

| Field | Rules |
|---|---|
| `start`/`end` | `YYYY-MM`; `end: null` renders as "Present". Dates and employment type must match the CV **exactly** (CS-05 acceptance — no added achievements). |
| `achievement` | optional; one specific publishable achievement per role, only if you supply it (OI-14). No inflated wording — CI-01 bans unmeasured claims ("high performance", "scalable"). |
| order | most recent first in the file (UXD §4.4). Verify/correct the Hatf and BATU start dates above — they are placeholders. |

---

## 4. `projects/<slug>.yaml` — the core file

One file per project. **The filename is the slug** → stable URL `/work/<slug>` (FR-02). Private project filenames must not reveal the client (PRD §23).

### Full template (annotated)

```yaml
# ── Identity ──────────────────────────────────────────────
name: Smart Car                    # public name; anonymised for private projects
access: source                     # live | source | private  — REQUIRED, no default (OI-05)
featuredRank: 1                    # 1–3 for the home page, omit otherwise. Exactly 3 total.
order: 1                           # position in /work, your judgment per PR-02
                                   # (complexity, clarity of role, evidence strength — never hosting)

# ── Card (PR-01: one structure for all projects) ─────────
card:
  headline: >                      # problem-and-solution sentence, plain language
    A small-scale self-driving RC car that steers from camera
    and motion-sensor data, running on a Raspberry Pi 5.
  role: >                          # "My role" one-liner — CI-02: your role, not the team's
    Designed and trained the driving model and built the control
    loop, in a two-person sub-team.
  layers: [hardware, model]        # canonical: hardware | model | api | interface (OI-15)
  technologies:                    # 3–5 only (PR-01)
    - Python
    - TensorFlow Lite
    - OpenCV
    - Raspberry Pi
  image:                           # primary visual evidence — real or labelled diagram (CI-04)
    src: images/projects/smart-car/card.webp
    alt: The RC car on its test track, camera and Raspberry Pi mounted on the chassis
    redacted: false                # true → published with "data replaced" label (PR-07)

# ── Links (per access type) ──────────────────────────────
links:
  live: null                       # Live only
  repo: https://github.com/…       # Source-available, or Live + code button
  demoVideo: null                  # optional recording, 30–90 s with captions (PR-06)
demoAccount: null                  # optional {username, password} if the live demo needs login

# ── Evidence media (AC-07, PF-02/03, CI-04) ──────────────
media:
  - type: video                    # image | video | diagram
    src: images/projects/smart-car/track-run.mp4
    poster: images/projects/smart-car/track-run-poster.webp   # required for video (PF-03)
    captions: images/projects/smart-car/track-run.vtt         # required for video (AC-07)
    alt: The car following the lane and slowing for an obstacle on the physical track
    caption: A full lap on the test track, real run, no speed-up
  - type: diagram                  # type=diagram is always labelled "diagram" in the UI (CI-04)
    src: images/projects/smart-car/architecture.webp
    alt: Diagram of camera and IMU feeding the CNN-LSTM model, which outputs steering and throttle

# ── Case study (PR-09) ───────────────────────────────────
# Omit the whole key → no case-study page. If present, the build enforces
# the publish minimum: summary, problem, myRole, whatIBuilt, ≥1 decision, ≥1 evidence item.
caseStudy:
  summary: |                       # REQUIRED, < 80 words: problem, role, team, duration, result
    …
  problem: |                       # REQUIRED
    …
  whyItMattered: |                 # optional — omitted sections are hidden, never empty
    …
  solution: |                      # optional
    …
  myRole: |                        # REQUIRED — what you did AND what others did (CI-02)
    …
  whatIBuilt: |                    # REQUIRED
    …
  challenges: |                    # optional
    …
  decisions:                       # REQUIRED, ≥ 1. Each: problem → options → choice → trade-off
    - id: imu-fusion
      title: Fusing camera and motion-sensor input
      problem: Camera-only steering failed under glare and lighting shifts.
      options:
        - Camera-only CNN, larger dataset
        - IMU-only control
        - Dual-input CNN-LSTM fusing both
      choice: Dual-input CNN-LSTM
      tradeoff: More training data and synchronization work, in exchange for stable steering.
      featureOnHome: true          # CS-04 candidate — exactly 3 across all projects
  outcome: |                       # optional but expected — include limitations honestly
    …                              # ("what does not work well yet" is strong evidence, HMG)
  evidence: |                      # REQUIRED — what supports the outcome; reference media items
    …
  metrics:                         # optional — every metric MUST state its measurement method
    - label: On-device inference time           # (CF-02: unmeasured numbers are deleted)
      value: "…"
      method: TFLite call timed over 1000 frames on the Pi 5; median and p95 reported

# ── Private projects only (PR-07/08) ─────────────────────
private:
  permissionConfirmed: false       # PR-08: while false, the project is EXCLUDED from the build
  industry: geotechnical engineering     # general terms only — allowed
  scale: "approx. 8 modules, 6 roles"    # approximate size — allowed
  # never: client name/logo, server addresses, business logic, commercial figures

# ── SEO (SEO-02) ─────────────────────────────────────────
seo:
  title: Smart Car — case study
  description: …                   # share preview — no confidential info
  shareImage: images/og/smart-car.webp   # 1200×630
```

### Per-project notes (from `projects.md` §4–5)

| Slug | Access type | Layers | What you must supply |
|---|---|---|---|
| `smart-car` | **UNKNOWN — decide** (OI-05) | hardware · model | video of a real run, architecture diagram, inference-time measurement, dataset size, failure cases, what the 2nd sub-team member did |
| `cemp` | UNKNOWN | api · interface | screenshots, data-model diagram, user count if documented |
| `e-commerce` | UNKNOWN | api · interface | screenshots, order-state diagram, how payment is handled |
| `smart-home` | UNKNOWN | hardware · model | video, diagram, security limits of face recognition |
| `smart-city-2027` | UNKNOWN | all four | system map, one integration problem, evidence of leadership scope |
| `ramssko` | UNKNOWN | api · interface (PROPOSED) | permission check (PR-08), your exact role vs the org, evidence assets |
| `coffeeos` | UNKNOWN | api · interface (PROPOSED) | **stack is unknown** — supply technologies; permission, role, evidence |

`featuredRank` candidate set (PROPOSED): Smart Car · Ramssko · CoffeeOS — finalize after access types and evidence land.

### CS-04 "How I engineer" — derived, not configured

The home section renders the 3 decisions marked `featureOnHome: true` across all projects. It appears **only if ≥ 2 are complete** (problem + options + choice + trade-off all filled). Candidates: IMU fusion (Smart Car), TFLite quantization (Smart Car), Repository Pattern + config-driven architecture (CEMP). You write the reasons and trade-offs — `{DECISION_DETAILS}` (OI-10). The technical basis is in the PRF; what is missing is *why* you chose and *what it cost*.

---

## 5. Asset preparation rules

| Asset | Spec |
|---|---|
| Screenshots | PNG or WebP, ≤ 1600 px wide, readable text (PF-02). Real screens only — never mockups or stock (CI-04). |
| Redacted shots | redaction **baked into the pixels**, not an overlay; metadata stripped (PR-07, CI-05) |
| Diagrams | SVG preferred, or WebP; always have meaningful `alt` |
| Videos | mp4/webm, 30–90 s, **with `.vtt` captions** (AC-07), plus a poster image; real run, labelled if demo data |
| OG images | 1200×630 WebP per project, no confidential info (SEO-02) |
| Photo | from `assets/personal-images/` — the two studio portraits qualify; avatar does not (OI-11) |
| CV | corrected PDF at `public/cv/Ziad-Hassan-CV.pdf` — resolve the name mismatch with `assets/CV/Ziad_Hassan.pdf` (G-08) |
| File names | never reveal a client (PRD §23); lowercase-kebab |

## 6. Owner supply checklist

In priority order — the build can start once items 1–3 land:

- [ ] **1. Access type + links for all 7 projects** (OI-05) — one line each
- [ ] **2. Permission confirmation for private projects** (PR-08) — written approval or contract check; without it they are excluded
- [ ] **3. Evidence assets for the 3 featured projects** (OI-06): screenshots minimum, video where it exists
- [ ] 4. ≥ 2 complete decisions with reasons and trade-offs (OI-10)
- [ ] 5. CoffeeOS stack + your exact role in Ramssko/CoffeeOS vs the org
- [ ] 6. GitHub/LinkedIn URLs confirmed (OI-07)
- [ ] 7. Corrected CV PDF (OI-13, G-08)
- [ ] 8. About text ≤ 150 words + availability (OI-08/09) — site ships without CS-06 if absent
- [ ] 9. Optional: one achievement per role (OI-14), Smart Car inference measurement

# Antigravity Project Instructions: omkar.dev

## 1. Project Identity & Purpose
- **Portfolio Owner**: Omkar Dhakane (`OmkarD09`)
- **Education**: B.E. Computer Engineering, MGM’s College of Engineering and Technology, University of Mumbai (CGPA 8.2/10 · Aug. 2024 – Expected May 2028)
- **Professional Specialization**:
  - Full-stack engineering & modern web architecture
  - AI-powered applications, RAG, & deterministic policy verification
  - Open-source exploration & contributions (`accordproject/apap`, `OWASP/Nest`, `precogly/precogly`, `AOSSIE-Org/SkillBot`)
  - Hackathon tech leadership & product engineering
- **Truth In Content**: Do not fabricate employment history, client work, merged PRs, vanity awards, metrics, testimonials, or project outcomes. Every fact must come directly from Omkar's resumes, verified GitHub API metadata, or READMEs.

---

## 2. Design System: Carbon & Acid Lime

Replaced the earlier Dark Organic palette per owner request (2026-12-26).

| Token Name | Hex Code | Role & Usage |
| :--- | :--- | :--- |
| **Carbon** | `#0E0F10` | Primary background, root canvas |
| **Charcoal Surface** | `#17191C` | Secondary elevated surfaces, interactive stages |
| **Slate Panel** | `#202328` | Active subtle contrast rows, control surfaces |
| **Crisp Bone** | `#F2F4EF` | Primary typography (`17.33:1` on Carbon) |
| **Cool Stone** | `#9BA19B` | Secondary metadata, labels (`7.28:1` on Carbon) |
| **Acid Lime** | `#C8F169` | Primary accent, full-bleed open-source chapter, key CTAs (`14.84:1` on Carbon) |
| **Acid Lime Hover** | `#B5E04F` | Hover state for Acid Lime actions |

### Creative Principles
- **Zero random imagery**: No museum/stock filler plates unrelated to engineering.
- **No repeated projects**: Every project is showcased once inside the unified interactive work stage.
- **No slop**: No purple-blue gradients, no orange glows, no glassmorphism blur cards, no nested card-in-card boxes, no eyebrows, no `01`/`02` index-number soup, no monospace outside literal code blocks, no bouncing/elastic easing.

---

## 3. Technical Stack & Engineering Standards
- **Core Framework**: Next.js (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4 configured with Carbon & Acid Lime tokens
- **Motion**: GSAP (`gsap` + `@gsap/react` + `ScrollTrigger`) and `motion` (Motion for React)
- **Icons**: `lucide-react` + Iconify brand glyphs
- **Accessibility & Quality**: Keyboard navigability, semantic HTML, WCAG AA/AAA contrast, explicit `prefers-reduced-motion` support, zero hydration warnings, strict TypeScript.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

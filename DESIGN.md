# DESIGN.md — omkar.dev Visual System Specification

## 1. Aesthetic Thesis: Carbon & Acid Lime
Sharp, kinetic product-engineering aesthetic built around deep mineral carbon (`#0E0F10`), crisp bone typography (`#F2F4EF`), cool stone metadata (`#9BA19B`), and high-voltage Acid Lime (`#C8F169`)—zero glows, zero gradients, zero unrelated stock/museum imagery, and zero duplicated project sections.

- **Design Variance**: **8 / 10** — Interactive canvas-field hero, unified split-stage project showcase with live per-project state toggles, full-bleed inverted Acid Lime open-source band, asymmetric achievements/leadership spread, factual skills & education grid, and edge-to-edge display wordmark footer.
- **Motion Intensity**: **8 / 10** — Cursor-reactive node field `<canvas>`, GSAP masked reveals and scroll-linked parallax/progress, `AnimatePresence` + shared `layoutId` state morphs, magnetic subtle hover shifts, strict `prefers-reduced-motion` compliance.
- **Visual Density**: **5 / 10** — Clean scannability with purposeful whitespace.

---

## 2. Palette & Verified Contrast Ratios

| Token | Hex | Contrast Ratio | Application |
| :--- | :--- | :--- | :--- |
| **Carbon** | `#0E0F10` | Primary ground / ink on Acid Lime (`14.84:1`) | Root canvas, hero, work, achievements, footer |
| **Charcoal Surface** | `#17191C` | Bone on Surface (`15.6:1`) | Interactive showcase stage, skills & education band |
| **Slate Panel** | `#202328` | Bone on Panel (`13.8:1`) | Subtle control surfaces and hover states |
| **Crisp Bone** | `#F2F4EF` | On Carbon (`17.33:1`) | Headings, body copy, primary contrast text |
| **Cool Stone** | `#9BA19B` | On Carbon (`7.28:1`) | Secondary metadata, dates, captions |
| **Acid Lime** | `#C8F169` | On Carbon (`14.84:1`) | Primary accent, CTAs, inverted Open Source chapter |
| **Acid Lime Hover** | `#B5E04F` | Hover variant | Interactive hover state on Acid Lime buttons |

---

## 3. Typography
- **Display, UI & Body**: `Bricolage Grotesque` (variable `opsz`, self-hosted via `next/font/google`), tight display tracking (`-0.025em` to `-0.045em`), `text-wrap: balance` on headings, `text-wrap: pretty` on prose, `tabular-nums` for dates/ranks/CGPA/counts.
- **Literal Code Only**: `JetBrains Mono` strictly inside `<code>` / `<pre>` blocks.

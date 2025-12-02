---
trigger: always_on
---

# Landing Page Ruleset for Building Site CCTV (Antigravity)

## 1. Technical Rules
- All output must be **HTML + CSS only** (no JavaScript unless explicitly requested).
- Use **semantic HTML5** elements:
  - `<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`
  - Structural tags like `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`.
- **Separation of concerns**:
  - HTML = structure and content.
  - CSS = layout and styling (either embedded in `<style>` or separate file reference).
  - JavaScript
- Follow **SOLID-inspired front-end principles**:
  - **Single Responsibility**: Each section (hero, services, testimonials, etc.) has one clear purpose.
  - **Open for Extension**: Sections/components should be easy to extend with more content or blocks.
  - **Liskov Substitution**: Components can be swapped (e.g. one testimonial block for another) without breaking the layout.
  - **Interface Segregation**: Avoid “god components”; keep sections small and focused.
  - **Dependency Inversion**: Use CSS variables and utility classes instead of hardcoding values everywhere.
- Code must be:
  - Clean and consistently indented.
  - Readable and well-organised with comments separating major sections.
- Avoid inline styles unless explicitly requested.

---

## 2. Global Styling Rules
- Brand colours:
  - **Primary:** Modernised **orange** tone.
  - **Secondary:** Deep **black / charcoal**.
  - **Neutrals:** Greys and off-whites for backgrounds and text contrast.
- Define and use CSS variables, for example:
  - `--brand-orange`
  - `--brand-black`
  - `--brand-grey-light`
  - `--brand-grey-dark`
- Visual style:
  - Clean, modern, professional.
  - High contrast with bold accents of orange against dark backgrounds.
  - Subtle gradients and shadows allowed but not overused.
- Typography:
  - Strong, confident heading font.
  - Simple, legible body font.
  - Headings clearly differentiated by size and weight.
- Layout:
  - **Mobile-first** design.
  - Responsive grid or flexbox layouts.
  - Sections should stack vertically on mobile and use columns on larger screens.
- Buttons:
  - Primary CTA buttons use **orange** with white text.
  - Hover states should be clearly visible (e.g. slightly darker orange or subtle shadow).

---

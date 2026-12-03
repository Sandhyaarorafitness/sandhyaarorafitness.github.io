# Architecture, React Bits, Motion & Lead Integration Notes

## 1. Repository Stack Audit & Compatibility Solution
- **Existing Website Architecture (`sandhyaarorafitness.github.io`):** Multi-page static HTML/CSS/JS site hosted on GitHub Pages (`CNAME` → `sandhyaarorafitness.com`) with shared brand tokens (`--dark: #0E0E1A`, `--dark2: #1A1A2E`, `--red: #E94560`, `--cream: #FAF8F5`, `Playfair Display` + `DM Sans`), global styles in `/assets/css/service-components.css`, GA4 (`G-14SCYX3WLZ`), Meta Pixel (`1721719362646005`), AdSense (`ca-pub-3761890682449632`), and Python SEO verification script `scripts/seo-audit-check.py`.
- **Integration Pattern:** Built inside `free-resources-app/` using **Vite + React 18 + TypeScript + Motion + GSAP (`@gsap/react`)** and compiled via SSR pre-rendering directly into `/free-fitness-resources/indian-weight-loss-diet-plan/index.html` + hashed static bundles.

## 2. React Bits (`reactbits.dev`) & Motion (`motionsites.ai`)
- Uses open-source React Bits `SplitText`, `ScrollReveal`, and `BlurText` powered by `gsap` + `@gsap/react` and `motion/react`, keeping full SSR HTML visible immediately and honouring `(prefers-reduced-motion: reduce)`.
- Reviewed `https://github.com/unslothai/unsloth` and excluded it cleanly (LLM/diffusion training framework, unrelated to web UI).

## 3. Google Sheets Lead Form & Instant PDF Delivery
- Reuses the existing Sandhya Arora Fitness Google Apps Script Web App (`scripts/lead-form.js` / `online-personal-fitness-trainer/index.html`) so all leads from this page append directly into the **same Google Sheet** (`name`, `email`, `phone`, `page_url`, `page_title`, UTM parameters, plus optional extra parameters `fitness_goal`, `food_preference`, `resource_downloaded`, `found_via`).
- Immediately after Google Sheets confirms receipt, the client opens `/assets/downloads/free-7-day-indian-fat-loss-meal-planner.pdf` directly and displays a direct PDF open/download confirmation card + WhatsApp consultation link.

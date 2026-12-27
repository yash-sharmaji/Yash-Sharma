# Yash.sh — Modern Dev-OS portfolio

A single-page React / Vite site built with Tailwind CSS, Framer Motion, and Lucide icons. The primary interface uses Space Grotesk, DM Sans and JetBrains Mono, with matte charcoal surfaces and a shared accent-token system (EMBER, ACID, COBALT).

## Features

- Sticky telemetry with a live Asia/Kolkata clock, availability, accent cycling, command palette and scroll progress.
- Kinetic typographic entrance and pointer-responsive surface spotlights.
- Simulated browser shell with allowlisted commands, history, completion and full-screen mode.
- Searchable command palette: Ctrl/Cmd+K or slash; arrow selection, Enter and Escape.
- Interactive project workbench, including ShareX, CivicConnect and Sanket. ShareX has an illustrative allocation flow and client-side mutex lease simulator; CivicConnect has an illustrative sample map; Sanket has a reversible translation-flow visualization. These are not production telemetry or live model inference.
- Open-source log, technical stack tabs and contact form. The existing Express API is unchanged.
- Reduced-motion handling, responsive mobile layout, and local accent preference.

Sanket's project description follows the supplied brief. Its demo and repository URLs have not been confirmed and are intentionally omitted. ShareX data follows the existing portfolio; CivicConnect links and stack follow its repository README and repository homepage.

## Run locally

```sh
cd client
npm ci
npm run dev
```

The original portfolio is accessible at `/?view=classic` (real deployment only). The separate standalone HTML preview does not need a build or server and routes contact submissions to an email draft; the deployed site uses the existing contact API. Résumé links in the file preview point at the GitHub-hosted PDF.

## Safety and validation

Terminal commands never run arbitrary OS commands. The React production build and targeted lint passed. Browser interaction tests cover desktop/mobile terminal, command palette, accent toggle, project previews and mutex simulation. The deployed contact service was not exercised.

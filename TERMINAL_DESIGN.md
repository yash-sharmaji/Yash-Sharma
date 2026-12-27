# Terminal portfolio — design direction

The redesign uses a browser-based shell as the navigation language, instead of adding a decorative terminal to an ordinary portfolio.

## Experience

- An interruptible boot sequence runs once per browser session.
- A kinetic name reveal and a procedural orbital canvas provide visual identity. Pointer input changes the orbit; ASCII mode switches its renderer.
- Standard navigation remains available for recruiters; the command shell is optional, so nobody needs to know terminal syntax.
- Shell mode expands into a full-screen console. Escape closes it. Tab completes a matching command; arrow keys recall history.
- Ctrl/Cmd + K opens the searchable command menu.
- Projects are shown as a file explorer with explanatory architecture diagrams and links. Existing ShareX Redis simulator is retained.
- Contributions are shown as a git-log-inspired list using the repository's existing data, rather than invented live metrics.
- The existing contact endpoint is used. The frontend gracefully displays an error if the API is unavailable.
- A muted green/charcoal palette and a light mode are both provided, with reduced-motion handling.

## Commands

`help`, `whoami`, `ls`, `pwd`, `cd projects`, `cd contributions`, `cd stack`, `cd contact`, `cat about.txt`, `cat skills.txt`, `projects`, `contributions`, `skills`, `contact`, `resume`, `neofetch`, `history`, `clear`, `theme`, `matrix`, `fullscreen`.

Commands are an allowlisted client-side simulation; arbitrary system commands are not executed.

## Run

From the existing project root:

```sh
cd client
npm ci
npm run dev
```

For production use the existing repository's server and build workflow. The old design remains available at `/?view=classic`.

## Validation

The client production build and targeted lint passed. Desktop/mobile browser interaction checks covered shell commands, history, autocomplete, fullscreen, theme, project selection, command palette, classic view, mobile navigation, and absence of horizontal overflow. The deployed contact API was not exercised locally.

## Next iterations

- Add individual project case studies with verified diagrams, performance measurements and trade-offs.
- Build a tiny reversible terminal game or puzzle as a hidden command, without making it a barrier to finding contact or resume.
- Introduce a genuine GitHub contribution cache and graceful API limits, not fabricated terminal logs.
- Expand command completion to virtual paths and add focus management for every overlay.
- Review portfolioData claims, current resume, and project links before publishing.

# Testing

Unit tests cover finance calculations (including zero interest and invalid input), ownership totals, catalogue integrity, recommendation output, favourite behavior, and comparison limits. Playwright smoke tests cover discovery, saving/comparing, and finance schedule rendering.

Run:

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run test:e2e
```

Playwright browser binaries may require a one-time `npx playwright install chromium` on a new machine.

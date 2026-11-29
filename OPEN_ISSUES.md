# Open issues

Small known problems and ideas for this repo. Add an entry when you find
one; remove it in the PR that fixes it. See development/WORKFLOW.md.

## Bugs

## Enhancements

- [ ] **The editor toolbar's cloud status still has the old design.**
      `editortoolbar.tsx` has its own copy of `getOutOfDateText` ("Out of
      date by …") with typed colours. Bring it in line with the project
      tile's strip (`CloudTileStrip.tsx`, tokens). *Found 2026-11-29.*

- [ ] **No coverage floor.** The fork has no coverage tool (Microsoft's
      Mocha, no c8), so there's no `.coverage-floor` yet. *Found 2026-11-23.*

## Security


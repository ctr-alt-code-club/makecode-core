# Open issues

Small known problems and ideas for this repo. Add an entry when you find
one; remove it in the PR that fixes it. See development/WORKFLOW.md.

## Bugs

- [ ] **A deleted project can come back.** Deleting a project also deletes
      its cloud copy by name, but a failed cloud delete (offline, logged
      out) is only logged. The next Cloud Sync then reinstalls it, because
      it only skips names that exist locally. *Found 2026-12-04.*
- [ ] **Cloud sync shows a message on every start.** `syncFromCloud()` runs
      when the editor opens and always shows "No cloud projects to sync" or
      "All N cloud project(s) already exist locally". Only show a message
      when something was installed, or after a Cloud Sync click.
      *Found 2026-12-04.*

## Enhancements

- [ ] **Dead code left from cutting down the editor.** The toolbar's
      hardware menu, project name box and compile handlers, and the Report
      Abuse, Reset and import options, are commented out or unused in
      `editortoolbar.tsx`, `container.tsx` and `projects.tsx`. Delete them
      rather than comment them out: every Microsoft update clashes on them.
      Download also never shows its "Downloaded!" state now that it saves
      the file instead of compiling. *Found 2026-12-04.*
- [ ] **Little test cover for per-child storage and Cloud Sync.** Nothing
      tests `workspaceDbName` (each child's own projects), the sync's
      install-or-skip rule, or the login-failure path in `app.tsx`. Add
      table tests: it's children's data. *Found 2026-12-04.*

- [ ] **No coverage floor.** The fork has no coverage tool (Microsoft's
      Mocha, no c8), so there's no `.coverage-floor` yet. *Found 2026-11-23.*

## Security


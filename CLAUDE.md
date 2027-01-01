# CLAUDE.md: RJK134

**This repository is public.** Never add a password, key, address, or anything about a real student or client.

Owner: Richard Knapp. He is not a developer: use plain words, do the work, then say what changed.

| Folder | What it is |
| --- | --- |
| `veo-studio/` | A planner for short AI films. One page, plain JavaScript, saved in the browser only |
| `workhorse-setup/` | Set-up files for the old MacBook that gathers public data: scripts, database tables, n8n workflows |
| `tests/` | Checks that need no server |

## Rules

- The scripts in `workhorse-setup/` change a real computer, and some remove software. Never run one to test it: read it,
  and check it with `bash -n`.
- Passwords in `.env.example` and `docker-compose.yml` are placeholders. The real ones live only on the MacBook.
- The live data gathering is in `RJK134/Macbook`. Check there before changing a workflow here.

## Before a pull request

Run `node --test tests/*.test.mjs`.

Commits are authored by `Richard Knapp <167345619+RJK134@users.noreply.github.com>`. AI tools appear only as
`Co-authored-by:` lines. Open pull requests as drafts: Richard merges.

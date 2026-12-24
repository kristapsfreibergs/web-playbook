# gitlab.com

Checked 2026-12-24 on public projects of gitlab.com · Chrome, signed out · login: needed for private projects
**Terms: use the API, ask the user before opening web pages.** GitLab's [website terms](https://handbook.gitlab.com/handbook/legal/policies/website-terms-of-use/) (3.2) forbid "Using any process or device (automated or otherwise) to retrieve, index, 'data mine', 'scrape'" the website. The [GraphQL API](https://docs.gitlab.com/api/graphql/) is meant for programs and has [its own terms](https://handbook.gitlab.com/handbook/legal/api-terms/): rate limits, no bulk collection. robots.txt closes `/api/v*`, not `/api/graphql`. Use it only for the user's own work.

**Self-hosted GitLab** should work the same from a tab where the user is signed in, with the company's own address (not tested yet). Never put a company address in this file.

## Endpoints

| Address | What |
|---|---|
| POST `/api/graphql`, from a tab on the site | merge requests **with their line counts in one request**. Only reads when the query starts with `{`; never send a `mutation` without asking |
| GET `/api/v4/...` | the older API; one request per merge request for line counts |

No token needed: public projects work signed out, and a signed-in tab uses the user's login. Never open or read `/-/user_settings/personal_access_tokens`.

## Traps

- **Period:** filter on the merge date (`mergedAfter`, `mergedBefore`), not on "updated".
- **Work pushed without a merge request** isn't included. Say so.
- **Counting from commits goes wrong:** rebased commits appear several times, and the author's email is often not the account's.
- **Line counts include generated files,** such as lock files. A huge number usually means that, not a lot of work.
- **"Does not exist or no permission"** is not zero. Signed out, searching by person across all projects isn't allowed: name the project.

## Not mapped yet

Issues, pipelines, settings, code search.

## Tasks

| Task | Effect | File |
|---|---|---|
| List someone's merged work in a period, with changed lines ("what did they get done?") | only looks | [tasks/list-merged-work.md](tasks/list-merged-work.md) |

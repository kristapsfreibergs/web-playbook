# amplitude.com

From working notes, last used 2026-08-18 · Chrome · login: needed for everything
**Terms: ask the user first.** Amplitude's [Acceptable Use Policy](https://amplitude.com/aup) prohibits "using automated means, such as bots, to gain access to or use the Services". It stands under "Harmful Code or Bots", so it is unclear whether it covers an assistant, and the company's own contract may differ. Before opening the site, tell the user this and that access could be suspended. Go on only if they clearly say yes. robots.txt keeps crawlers out of the app (`app.amplitude.com`). Use it only for work in the user's own organisation.

Shows what people do in an app: events, users, charts.

## Pages

`ORG` = organisation slug, `APP` = project's numeric id: `https://app.amplitude.com`

| Address | What |
|---|---|
| `/analytics/ORG/home` | home, with the assistant's question box |
| `/analytics/ORG/users` | find a user by User ID |
| `/analytics/ORG/project/APP/search/amplitude_id%3DID/activity` | one user's timeline |
| `/data/ORG/PROJECT/events/main/latest` | all events with 30-day volumes |
| `/analytics/ORG/settings/projects` | projects and monthly volumes |
| `/analytics/ORG/settings/projects/APP/general` | project settings, shows the project id |
| `/analytics/ORG/settings/billing/usage` | plan limits and usage |
| `/analytics/ORG/chart/new/ID` | draft chart made by the assistant; **Save** keeps it |

`/analytics/ORG/settings/api-keys` holds secrets: don't open or read it, the user does that.

## Traps

- **No direct data calls:** `/api/2/` doesn't work from the page. Ask the assistant instead.
- **The assistant adds up daily numbers wrongly** and counts people twice. Ask for "the full period as one interval, not daily".
- **Long lists are cut off** at about 40 rows: group or filter instead.
- **It uses the last project** unless you name the project and its id.
- **Long conversations get stuck:** one question per new conversation.
- **"Users" may be devices:** unless the app identifies people at login, reinstalls and private windows count as new users.
- **Events can't be corrected** after they arrive, only renamed or merged in the Data section.

## Not mapped yet

Chart builder, cohorts, dashboards, experiments.

## Tasks

| Task | Effect | File |
|---|---|---|
| Get a number | only looks | [tasks/get-number.md](tasks/get-number.md) |
| See what one user did | only looks | [tasks/see-user-activity.md](tasks/see-user-activity.md) |
| Find what uses up the event limit | only looks | [tasks/find-event-volume.md](tasks/find-event-volume.md) |

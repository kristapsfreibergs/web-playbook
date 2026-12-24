# piearsta.lv

Checked 2026-12-24 · Chrome, signed out · login: not needed to see free times, needed to book
**Terms: ask the user first.** [robots.txt](https://www.piearsta.lv/robots.txt) allows the pages for everyone, but shuts out robots that collect for AI training by name, among them ClaudeBot and anthropic-ai ("ai-train=no, use=reference"). Tell the user this first; go on only after a clear yes.
Rules: read only what one person needs for their own appointment, and give the link. The [terms](https://www.piearsta.lv/lv/lietosanas-noteikumi/) don't mention automated tools. They forbid commercial use (3.11) and disturbing the site (3.2), and allow only its own pages (3.12): use its forms, buttons and links, never data addresses. Cloudflare checks silently: if it shows a check, stop.

Doctors and clinics in Latvia with free times. **Emergency: call 113, don't search here.** No medical advice: if the user is unsure which doctor they need, their family doctor decides.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find a doctor and free times | only looks | [tasks/find-doctors.md](tasks/find-doctors.md) |
| Clinics | only looks | `/lv/iestazu-katalogs/` |
| Remote consultation only | only looks, not mapped | the user: `digitalclinic.piearsta.lv` (asks about symptoms) |
| Book, cancel | **others see it** | the user, signed in |

## Traps

- **Never click a free time,** not even to see the price: it opens the booking, which can lock the time for others.
- **Never type a personal code, name, phone or symptom,** and don't sign in.
- **Green = STATE** (paid by the state), **blue = PRIVATE** (the patient or an insurer pays).
- **State-paid times are rare.** Search with `paid: 'state'`.
- **Prices are hardly ever shown.** A few doctors write one in their description. Otherwise give the phone number.
- **Many doctors are listed without online booking.** Phone only: `all: true`.
- **"Tuvākais pieraksta laiks" (first free time) can be wrong:** once the day it named had no time. The command says DOUBTFUL.
- **An address with a speciality forgets the town.** Use the form, as the command does.

## Good to know

Read 2026-12-24 in the site's [help](https://www.piearsta.lv/lv/ka-lietot/) and terms.

- **State-paid visit:** bring a referral (nosūtījums) from a family doctor or a specialist with a state contract, and an ID. The site doesn't name exceptions.
- **After booking** the clinic confirms within 24 hours. No answer? Call.
- **Cancel** at least 48 hours before. Paid in advance on the site: 100% back until 14 days before, 50% until 24 hours, then 25%. Remote: 100% until 24 hours before, then nothing.

## Not mapped yet

The clinic list, the remote clinic's own site (its terms weren't read), insurers, booking.

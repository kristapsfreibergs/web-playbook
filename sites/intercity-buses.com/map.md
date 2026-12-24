# intercity-buses.com

Checked 2026-12-24 · Chrome, signed out · login: not needed
Rules: robots.txt allows these pages. The [terms](https://intercity-buses.com/en/termsandconditions/) don't mention automated tools; they allow use for information about buses and forbid copying the content elsewhere. One page at a time.

All buses between the cities of Cyprus: Nicosia, Limassol, Larnaca, Paphos, Ayia Napa and Paralimni. Not the buses inside a city.

## What you can do here

| Task | Effect | Where |
|---|---|---|
| Find buses, stops and prices | only looks | [tasks/find-buses.md](tasks/find-buses.md) |
| Discounts and free travel | only looks | `/en/ticket-prices-2/`, read with `text` |
| Read notices: strikes, moved stops | only looks | same file, second command; some are only in Greek |
| Where is my bus now | only looks | route page, `text`: "LIVE" per stop |
| Top up a Motion card | costs money: the user | link "Motion Card TopUp" |

## Traps

- **The page always shows today's kind of day.** On a public holiday it shows the holiday timetable, also when you want a normal day. The command picks the right one.
- **`text` and `shot` show one direction only.** The other one is behind a button.
- **Days without buses, and moved times,** are in a separate notice above the timetable (such as Christmas and New Year), not in the timetable. The command counts them.
- **Limassol - Paphos** has its own Saturday timetable. Between Larnaca and Paphos without a change: two pages, see the task.
- **The small numbers matter:** those buses take another way and can skip stops, even the hospital or Ayia Napa.
- Times are for the first stop only. There are no times for the later stops, and no exact arrival times.
- **Larnaca airport** has no intercity stop. City buses 418, 419 and 440 go to Finikoudes in Larnaca, where the intercity buses start.
- No seats to book and no tickets online: the user pays the driver in cash.

## Not mapped yet

City buses, the live map.

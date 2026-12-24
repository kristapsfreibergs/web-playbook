# What an error means

sentry.io · from working notes, last used 2026-08-18 · names and addresses: [map](../map.md)

| Text | Likely cause |
|---|---|
| `ERR_NETWORK`, `Network Error` | no answer at all: server unreachable or the user's connection |
| `ECONNABORTED`, `timeout` | server too slow |
| `500` | bug on the server |
| `503`, `504` | server overloaded |
| `403`, `Token has expired` | missing permission, or needs to log in again |
| `Failed to fetch dynamically imported module` | a new version was released: refresh the page |

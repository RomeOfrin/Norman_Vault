# Norman's Vault

Personal budgeting app. Static site: no build step, no backend, no environment variables.

## Deploy

Push this folder to a Git repo and import it in Vercel. Framework preset: **Other**, no build command.

## Data

Everything is stored in the browser's localStorage on the device that entered it. There is no sync.

- On iPhone, use Share → Add to Home Screen. Safari clears storage for sites not opened in a week; installed web apps are exempt.
- Settings → Download JSON is the backup, Import JSON restores it.
- To move data from the Claude artifact version, export JSON there and import it here.

## Local development

Any static server works, for example `npx serve`.
